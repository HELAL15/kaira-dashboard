import { ReactNode } from 'react';
import { MdLocalOffer } from 'react-icons/md';

interface IProps {
  icon?: ReactNode;
  children?: ReactNode;
}

const DetailsCard = ({ icon = <MdLocalOffer />, children }: IProps) => {
  return (
    <p className="flex items-center gap-2 rounded-rounded px-6 py-2 bg-primary-light text-primary ">
      <i className="text-xl">{icon}</i>
      <span className="font-medium">{children}</span>
    </p>
  );
};

export default DetailsCard;
