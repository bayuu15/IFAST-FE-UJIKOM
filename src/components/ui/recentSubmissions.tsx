import { IoNotificationsOutline } from 'react-icons/io5';
import { FaCheckCircle } from 'react-icons/fa';
import { RiFileUploadFill } from 'react-icons/ri';
import { IoIosCloseCircle } from 'react-icons/io';
import { BsPatchCheck } from 'react-icons/bs';

interface RecentSubmissionsProps {
  iconColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  dateColor?: string;
  icon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  date?: string;
}

const RecentSubmissions: React.FC<RecentSubmissionsProps> = ({
  title,
  titleColor,
  subtitle,
  subtitleColor,
  icon,
  iconColor,
  date,
  dateColor,
}) => {
  return (
    <div>
      <li className="list-row items-center">
        <div className={`text-4xl font-thin ${iconColor}`}>{icon}</div>
        <div className="list-col-grow">
          <div className={`font-bold ${titleColor}`}>{title}</div>
          <div
            className={`text-xs uppercase ${subtitleColor} font-semibold opacity-50`}
          >
            {subtitle}
          </div>
        </div>
        <div className={`font-thin text-${dateColor}`}>{date}</div>
      </li>
    </div>
  );
};

export default RecentSubmissions;
