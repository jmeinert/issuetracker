import type { ReactNode } from 'react';

type PageProps = {
  title: string;
  children: ReactNode;
};

export function Page({ title, children }: PageProps) {
  return (
    <>
      <title>{`${title} - Issue Tracker`}</title>
      {children}
    </>
  );
}
