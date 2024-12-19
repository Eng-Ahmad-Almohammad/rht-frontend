import Image from 'next/image';
import Link from 'next/link';

const Button = ({
  onClick,
  btnType = 'button',
  variation = 'default',
  size = 'default',
  url = '#',
  icon = '',
  iconPosition = 'none',
  iconSize = 24,
  children,
  ...props
}) => {
  const variations = {
    default:
      'text-center bg-primary-darkGreen text-white rounded-md hover:bg-primary-hoverDarkGreen disabled:bg-secondary-gray',
    dangerous:
      'bg-primary-red text-white text-center rounded-md hover:bg-red-500',
    ghost: 'hover:bg-accent hover:text-accent-foreground'
  };

  const sizes = {
    default: 'h-12 p-3 my-4 mx-2',
    sm: 'h-8 px-3 my-4 mx-2',
    lg: 'h-14 p-3 my-4 mx-2',
    icon: 'min-h-8 min-w-8 p-1 my-1 mx-2'
  };

  const types = {
    button: 'min-w-24 group',
    link: 'min-w-24 inline-block content-center group'
  };

  return (
    <>
      {btnType === 'button' && (
        <button
          {...props}
          onClick={onClick}
          className={`${variations[variation]} ${sizes[size]} ${types[btnType]} ${props.className}`}
        >
          <span className="flex gap-2 justify-center">
            {iconPosition === 'left' && (
              <Image
                src={icon}
                width={iconSize}
                height={iconSize}
                alt="icon"
                className="group-hover:brightness-200"
              />
            )}
            {children}
            {iconPosition === 'right' && (
              <Image
                src={icon}
                width={iconSize}
                height={iconSize}
                alt="icon"
                className="group-hover:brightness-200"
              />
            )}
          </span>
        </button>
      )}
      {btnType === 'link' && (
        <Link
          {...props}
          href={url}
          className={`${variations[variation]} ${sizes[size]} ${types[btnType]}`}
        >
          <span className="flex gap-2 justify-center">
            {iconPosition === 'left' && (
              <Image
                src={icon}
                width={iconSize}
                height={iconSize}
                alt="icon"
                className="group-hover:brightness-200"
              />
            )}
            {children}
            {iconPosition === 'right' && (
              <Image
                src={icon}
                width={iconSize}
                height={iconSize}
                alt="icon"
                className="group-hover:brightness-200"
              />
            )}
          </span>
        </Link>
      )}
    </>
  );
};

export default Button;
