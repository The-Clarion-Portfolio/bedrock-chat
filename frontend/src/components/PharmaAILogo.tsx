import React from 'react';
import { BaseProps } from '../@types/common';
import { twMerge } from 'tailwind-merge';

type Props = BaseProps & {
  className?: string;
  light?: boolean;
  dark?: boolean;
};

const PharmaAILogo: React.FC<Props> = (props) => {
  return (
    <>
      {!props.light && !props.dark && (
        <>
          <img
            src="/images/ClarionPharmaAI-LogoReversed-2x.png"
            alt=""
            className={twMerge(
              "hidden dark:block",
              props.className
            )}
          />
          <img
            src="/images/ClarionPharmaAI-Logo-2x.png"
            alt=""
            className={twMerge(
              "dark:hidden",
              props.className
            )}
          />
        </>
      )}

      {props.light && (
        <img
            src="/images/ClarionPharmaAI-Logo-2x.png"
            alt=""
            className={props.className}
        />
      )}

      {props.dark && (
        <img
            src="/images/ClarionPharmaAI-LogoReversed-2x.png"
            alt=""
            className={props.className}
        />
      )}
    </>
  );
};

export default PharmaAILogo;
