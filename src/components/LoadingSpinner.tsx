import { HashLoader } from "react-spinners";

interface LoadingSpinnerProps {
  /** Use a 250px-high box instead of 70% of the screen */
  smallHeight?: boolean;
}

const LoadingSpinner = ({ smallHeight }: LoadingSpinnerProps) => {
  return (
    <div
      className={` ${smallHeight ? "h-[250px]" : "h-[70vh]"}
      flex 
      flex-col 
      justify-center 
      items-center `}
    >
      <HashLoader size={100} color="primary" />
    </div>
  );
};

export default LoadingSpinner;
