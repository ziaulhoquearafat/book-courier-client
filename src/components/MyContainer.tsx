import type { ReactNode } from "react";

interface MyContainerProps {
  className?: string;
  children?: ReactNode;
}

const MyContainer = ({ className, children }: MyContainerProps) => {
  return <div className={`${className} max-w-7xl mx-auto`}>{children}</div>;
};

export default MyContainer;
