import classnames from 'classnames';
import React from 'react';

import LoadingAnimation from "../Loading";
import styles from "./styles.module.scss";

type ButtonType = 'additional' | 'main' | 'secondary';
type ButtonSize = 'normal' | 'large' | '';

interface IButtonProps {
  text: string;
  type: ButtonType;
  arrowIcon?: React.ReactNode;
  iconSize?: number;
  className?: string;
  size?: ButtonSize;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  loading?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<IButtonProps> = ({
  text,
  arrowIcon,
  iconSize = 24,
  type = 'main',
  size = '',
  className,
  onClick,
  loading,
  disabled,
}) => {
  const letterArray = text.split('');

  return (
    <button
      className={classnames(
        styles.wrapper,
        styles[type],
        styles[size],
        className,
        loading ? styles.loading : '',
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {type === 'main' || type === 'secondary' ? (
        !loading ? (
          Array.from(Array(2), (_, i) => (
            <span className={styles.textWrapper} key={i}>
              {letterArray.map((letter, letterIndex) => {
                return (
                  <span
                    className={classnames(
                      styles.letterWrapper,
                      letter === ' ' ? styles.space : '',
                    )}
                    key={letterIndex + 1}
                    style={{
                      transition:
                        letterArray.length > 10
                          ? `${(letterIndex + 2) / 20}s`
                          : `${(letterIndex + 2) / 10}s`,
                    }}
                  >
                    {letter}
                  </span>
                );
              })}
            </span>
          ))
        ) : (
          <LoadingAnimation />
        )
      ) : (
        text
      )}

      {arrowIcon && (
        <span
          className={styles.arrowWrapper}
          style={{ width: iconSize, height: iconSize }}
        >
          {arrowIcon}
        </span>
      )}
    </button>
  );
};
