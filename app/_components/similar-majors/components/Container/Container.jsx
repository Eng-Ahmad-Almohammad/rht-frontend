'use client';
import React, { forwardRef } from 'react';
import classNames from 'classnames';

import { Remove } from '@/app/_components/similar-majors/components/Item';

import styles from './Container.module.scss';
import { useTranslation } from 'react-i18next';

export const Container = forwardRef(
  (
    {
      children,
      columns = 1,
      // eslint-disable-next-line no-unused-vars
      handleProps,
      horizontal,
      hover,
      onClick,
      onRemove,
      label,
      placeholder,
      style,
      scrollable,
      shadow,
      unstyled,
      isRemovable,
      isDroppable,
      ...props
    },
    ref
  ) => {
    const Component = onClick ? 'button' : 'div';
    const { i18n } = useTranslation(['translation']);
    const locale = i18n.language;
    return (
      <Component
        {...props}
        ref={ref}
        style={{
          ...style,
          '--columns': columns
        }}
        className={classNames(
          styles.Container,
          unstyled && styles.unstyled,
          horizontal && styles.horizontal,
          hover && styles.hover,
          placeholder && styles.placeholder,
          scrollable && styles.scrollable,
          shadow && styles.shadow
        )}
        onClick={onClick}
        tabIndex={onClick ? 0 : undefined}
      >
        {label ? (
          <div
            className={`${styles.Header} min-h-[53px]`}
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
          >
            {label}
            {isRemovable && isDroppable ? (
              <div className={styles.Actions}>
                {onRemove ? <Remove onClick={onRemove} /> : null}
                {/* TODO */}
                {/* <Handle {...handleProps} /> */}
              </div>
            ) : (
              ''
            )}
          </div>
        ) : null}
        {placeholder ? children : <ul>{children}</ul>}
      </Component>
    );
  }
);

Container.displayName = 'Container';
