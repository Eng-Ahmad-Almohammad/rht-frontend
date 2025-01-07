import React, { useEffect } from 'react';
import classNames from 'classnames';

import { Handle, Remove } from './components';

import styles from './Item.module.scss';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-tooltip';

export const Item = React.memo(
  React.forwardRef((props, ref) => {
    const {
      color,
      dragOverlay,
      dragging,
      disabled,
      fadeIn,
      handle,
      handleProps,
      // eslint-disable-next-line no-unused-vars
      height,
      index,
      listeners,
      onRemove,
      renderItem,
      sorting,
      style,
      transition,
      transform,
      value,
      majorsMap,
      wrapperStyle,
      ...restProps
    } = props;

    useEffect(() => {
      if (!dragOverlay) {
        return;
      }

      document.body.style.cursor = 'grabbing';

      // eslint-disable-next-line consistent-return
      return () => {
        document.body.style.cursor = '';
      };
    }, [dragOverlay]);
    const { i18n } = useTranslation(['translation']);
    const locale = i18n.language;
    return renderItem ? (
      renderItem({
        dragOverlay: Boolean(dragOverlay),
        dragging: Boolean(dragging),
        sorting: Boolean(sorting),
        index,
        fadeIn: Boolean(fadeIn),
        listeners,
        ref,
        style,
        transform,
        transition,
        value
      })
    ) : (
      <li
        className={classNames(
          styles.Wrapper,
          fadeIn && styles.fadeIn,
          sorting && styles.sorting,
          dragOverlay && styles.dragOverlay
        )}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        style={{
          ...wrapperStyle,
          transition: [transition, wrapperStyle?.transition]
            .filter(Boolean)
            .join(', '),
          '--translate-x': transform
            ? `${Math.round(transform.x)}px`
            : undefined,
          '--translate-y': transform
            ? `${Math.round(transform.y)}px`
            : undefined,
          '--scale-x': transform?.scaleX ? `${transform.scaleX}` : undefined,
          '--scale-y': transform?.scaleY ? `${transform.scaleY}` : undefined,
          '--index': index,
          '--color': color
        }}
        ref={ref}
      >
        <Tooltip
          id={value}
          place={'top'}
          content={
            <p>
              {locale === 'ar'
                ? majorsMap[value].university_name_ar
                : majorsMap[value].university_name_en}
            </p>
          }
        />
        <div
          className={classNames(
            styles.Item,
            dragging && styles.dragging,
            handle && styles.withHandle,
            dragOverlay && styles.dragOverlay,
            disabled && styles.disabled,
            color && styles.color
          )}
          style={style}
          data-cypress="draggable-item"
          {...(!handle ? listeners : undefined)}
          {...restProps}
          tabIndex={!handle ? 0 : undefined}
          data-tooltip-id={value}
        >
          {locale === 'ar'
            ? majorsMap[value].name_ar
            : majorsMap[value].name_en}
          <span className={styles.Actions}>
            {onRemove ? (
              <Remove className={styles.Remove} onClick={onRemove} />
            ) : null}
            {handle ? <Handle {...handleProps} {...listeners} /> : null}
          </span>
        </div>
      </li>
    );
  })
);

Item.displayName = 'Item';
