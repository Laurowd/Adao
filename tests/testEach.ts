import { it } from "node:test";
import { format } from "node:util";

type TestBody<Args extends readonly unknown[]> = (...args: Args) => void | Promise<void>;

export function testEach<T extends readonly unknown[]>(
  cases: readonly T[]
): (title: string, body: TestBody<T>) => void;
export function testEach<T>(
  cases: readonly T[]
): (title: string, body: TestBody<[T]>) => void;
export function testEach(cases: readonly unknown[]) {
  return (title: string, body: TestBody<unknown[]>) => {
    cases.forEach((row, index) => {
      const args = Array.isArray(row) ? row : [row];
      let position = 0;
      const name = title.replace(/%[sj#]/g, (token) =>
        token === "%#" ? String(index) : format(token, args[position++])
      );
      it(name, () => body(...args));
    });
  };
}
