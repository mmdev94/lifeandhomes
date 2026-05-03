interface PaginatedPayload {
  page: number;
  pageSize: number;
  total: number;
}

interface PaginatedResponse<T> {
  page: number;
  pageSize: number;
  total: number;
  items: T[];
}

// All HTML inputs are either string or undefined
// type InputValue = string | undefined;
type InputValue = number | null | string | undefined;

type FormInputType<T, K extends keyof T> = Omit<T, K> & {
  [P in K]: InputValue;
};

type MakeOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type {
  PaginatedPayload,
  PaginatedResponse,
  InputValue,
  FormInputType,
  MakeOptional,
};
