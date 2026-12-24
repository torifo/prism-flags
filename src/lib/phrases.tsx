import { Fragment } from 'react';

/** 日本語の文を、語の途中で折り返さないよう、ひらがな・読点の次だけで折る（break-keep と組で使う） */
export const phrases = (text: string) =>
  text.split(/(?<=[ぁ-ん、。])(?=[^ぁ-んー、。）」\s])/).map((phrase, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {phrase}
    </Fragment>
  ));
