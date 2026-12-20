export type BaseErrorMeta = Record<string, unknown> | null;

export interface BaseErrorCore<
  TCode extends string,
  TMeta extends BaseErrorMeta,
> {
  code: TCode;
  message: string;
  meta: TMeta;
}

export type AnyBaseErrorCore = BaseErrorCore<string, BaseErrorMeta>;
