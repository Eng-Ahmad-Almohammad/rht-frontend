import NextAuth, { CredentialsSignin } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { verifyLoginOTP, getRefreshToken } from '@/lib/auth';
import { jwtDecode } from 'jwt-decode';
import { NextResponse } from 'next/server';
import { GetSystemStatus } from './lib/actions';

class InvalidLoginError extends CredentialsSignin {
  code = 400;
}

class ServerError extends CredentialsSignin {
  code = 500;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  pages: {
    signIn: '/login'
  },
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60
  },
  callbacks: {
    async authorized({ auth, request }) {
      // check user is logedin
      const isLoggedIn = !!auth?.user;
      const userPermissions = auth?.user?.permissions;

      if (
        !isLoggedIn &&
        (request.nextUrl.pathname.includes('/login') ||
          request.nextUrl.pathname.includes('/forget-password') ||
          request.nextUrl.pathname.includes('/forget-password-otp'))
      ) {
        return true;
      }

      if (!isLoggedIn) {
        return false;
      }
      if (
        isLoggedIn &&
        (request.nextUrl.pathname.includes('/login') ||
          request.nextUrl.pathname.includes('/forget-password') ||
          request.nextUrl.pathname.includes('/forget-password-otp'))
      ) {
        return NextResponse.redirect(new URL('/', request.nextUrl));
      }
      const mustChangePassword = auth?.user?.mustChangePassword;
      if (
        isLoggedIn &&
        mustChangePassword === true &&
        request.nextUrl.pathname.includes('/change-password')
      ) {
        return true;
      }

      if (mustChangePassword === true) {
        return NextResponse.redirect(
          new URL('/change-password', request.nextUrl)
        );
      }
      const protectedRoutes = [
        {
          path: '/final-result',
          requiredPermissions: ['12', '6']
        },
        {
          path: '/settings/notifications',
          requiredPermissions: ['11']
        },
        {
          path: '/settings/all-priorities',
          requiredPermissions: ['5']
        },
        {
          path: '/settings/similar-majors',
          requiredPermissions: ['4']
        },
        {
          path: '/settings/processing',
          requiredPermissions: ['3']
        },
        {
          path: '/users',
          requiredPermissions: ['1']
        },
        {
          path: '/accepted-students',
          requiredPermissions: ['2']
        },
        {
          path: '/processing-transfers',
          requiredPermissions: ['6']
        },
        {
          path: '/objected-students',
          requiredPermissions: ['7']
        },
        {
          path: '/wrong-choices',
          requiredPermissions: ['8']
        },
        {
          path: '/records',
          requiredPermissions: ['9']
        },
        {
          path: '/reports',
          requiredPermissions: ['10']
        },
        {
          path: '/report',
          requiredPermissions: ['12']
        }
      ];

      const approvalLockedRoutes = [
        '/settings/notifications',
        '/settings/processing',
        '/settings/all-priorities',
        '/settings/similar-majors',
        '/wrong-choices',
        '/objected-students',
        '/processing-transfers',
        '/accepted-students'
      ];

      const currentYear = new Date().getFullYear();

      const response = await GetSystemStatus(currentYear);
      if (response === null) {
        return NextResponse.redirect(
          new URL('/system-locked', request.nextUrl)
        );
      }
      const { status, responseBody } = response;
      if (status !== 200) {
        return NextResponse.redirect(
          new URL('/system-locked', request.nextUrl)
        );
      }
      const {
        transfer_lock,
        first_approved,
        final_approved,
        high_education_approved
      } = responseBody;

      if (final_approved) {
        if (approvalLockedRoutes.includes(request.nextUrl.pathname)) {
          return NextResponse.redirect(
            new URL('/process-completed', request.nextUrl)
          );
        } else {
          return true;
        }
      } else if (transfer_lock || first_approved || high_education_approved) {
        if (
          auth?.user?.permissions.length === 1 &&
          auth?.user?.permissions.includes('12') &&
          !first_approved
        ) {
          return NextResponse.redirect(new URL('/', request.nextUrl));
        }
        if (
          approvalLockedRoutes.some(route =>
            request.nextUrl.pathname.includes(route)
          ) &&
          !request.nextUrl.pathname.includes('/system-locked')
        ) {
          return NextResponse.redirect(
            new URL('/system-locked', request.nextUrl)
          );
        } else {
          return true;
        }
      } else if (
        auth?.user?.permissions.length === 1 &&
        auth?.user?.permissions.includes('12') &&
        !first_approved &&
        (request.nextUrl.pathname.includes('/report') ||
          request.nextUrl.pathname.includes('/final-result'))
      ) {
        return NextResponse.redirect(new URL('/', request.nextUrl));
      }

      if (isLoggedIn && !auth?.user?.isAdmin) {
        if (
          auth?.user?.permissions.length === 0 &&
          request.nextUrl.pathname !== '/en' &&
          request.nextUrl.pathname !== '/ar' &&
          request.nextUrl.pathname !== '/' &&
          !request.nextUrl.pathname.includes('/unauthorized') &&
          !request.nextUrl.pathname.includes('/profile')
        ) {
          return NextResponse.redirect(
            new URL('/unauthorized', request.nextUrl)
          );
        }

        for (const route of protectedRoutes) {
          if (request.nextUrl.pathname.includes(route.path)) {
            const hasPermission = route.requiredPermissions.some(perm =>
              userPermissions.includes(perm)
            );

            if (!hasPermission) {
              return NextResponse.redirect(
                new URL('/unauthorized', request.nextUrl)
              );
            } else {
              return true;
            }
          }
        }
      }

      return isLoggedIn;
    },
    async jwt({ token, user }) {
      // First time JWT is created, add user info to the token

      if (user) {
        token.id = user.id;
        token.isAdmin = user.isAdmin;
        token.token = user.token;
        token.refresh = user.refresh;
        token.accessTokenExpires = user.exp;
        token.iat = user.iat;
        token.mustChangePassword = user.mustChangePassword;
        token.permissions = user.permissions;
        token.arabicName = user.arabicName;
        token.englishName = user.englishName;
        token.arabicRank = user.arabicRank;
        token.englishRank = user.englishRank;
        token.rankCode = user.rankCode;
      } else {
        const currentTime = Math.floor(Date.now() / 1000);
        if (currentTime >= token?.accessTokenExpires) {
          const refreshToken = JSON.stringify({ refresh: token?.refresh });
          const newToken = await getRefreshToken(refreshToken);
          const jsonResponse = await newToken.json();
          token.token = jsonResponse.access;
          const decodedJWT = jwtDecode(jsonResponse.access);
          token.accessTokenExpires = decodedJWT.exp;
        }
      }
      return token;
    },
    session({ session, token }) {
      // Send token properties to the client-side session object
      session.user.id = token.id;
      session.user.isAdmin = token.isAdmin;
      session.user.token = token.token;
      session.user.refresh = token.refresh;
      session.user.accessTokenExpires = token.accessTokenExpires;
      session.user.iat = token.iat;
      session.user.permissions = token.permissions;
      session.user.mustChangePassword = token.mustChangePassword;
      session.user.arabicName = token.arabicName;
      session.user.englishName = token.englishName;
      session.user.arabicRank = token.arabicRank;
      session.user.englishRank = token.englishRank;
      session.user.rankCode = token.rankCode;
      return session;
    }
  },

  providers: [
    Credentials({
      credentials: {
        otpNumber: '',
        password: '',
        username: ''
      },
      //! give the user the credentials he have when he trying to login in to system
      async authorize(credentials) {
        let user = null;
        const bodyJs = JSON.stringify({
          // eslint-disable-next-line camelcase
          otp_number: credentials.otpNumber,
          password: credentials.password,
          username: credentials.username
        });
        const response = await verifyLoginOTP(bodyJs);
        if (response === null) {
          throw new ServerError();
        }
        if (response.ok) {
          const jsonResponse = await response.json();
          const decodedJWT = jwtDecode(jsonResponse.access);
          user = {
            id: decodedJWT.user_id,
            token: jsonResponse.access,
            refresh: jsonResponse.refresh,
            isAdmin: decodedJWT.is_admin,
            exp: decodedJWT.exp,
            iat: decodedJWT.iat,
            mustChangePassword: decodedJWT.must_change_password,
            permissions: decodedJWT.permissions,
            arabicName: decodedJWT.arabicName,
            englishName: decodedJWT.englishName,
            arabicRank: decodedJWT.arabicRank,
            englishRank: decodedJWT.englishRank,
            rankCode: decodedJWT.rankCode
          };
        } else {
          const jsonRes = await response.json();
          throw new InvalidLoginError(jsonRes.otp_number[0]);
        }
        if (!user) {
          return null;
        }

        return user;
      }
    })
  ]
});
