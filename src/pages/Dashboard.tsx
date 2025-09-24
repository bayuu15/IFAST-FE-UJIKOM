import AreaChart from '@/components/ui/areaChart';
import dayjs from 'dayjs';
import { Container1, Container2 } from '@/components/ui/container';
import RecentSubmissions from '@/components/ui/recentSubmissions';
import { formatRupiah } from '@/helpers/formatRupiah';
import submissionStore from '@/store/submissions.store';
import { BsPatchCheck } from 'react-icons/bs';
import { CiStickyNote } from 'react-icons/ci';
import { FaCheckCircle } from 'react-icons/fa';
import { FaCoins, FaFileArrowUp, FaSpinner } from 'react-icons/fa6';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { MdError } from 'react-icons/md';
import userStore from '@/store/user.store';

const Dashboard = () => {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const { user } = userStore();
  const {
    submissionTotal,
    submissionApprovedTotal,
    submissionRejectedTotal,
    submissionApprovedCostTotal,
    submissionCostTotal,
    submissionListGroupedByMonth,
    submissionList,
  } = submissionStore();
  const totalPengeluaranKeseluruhan = formatRupiah(submissionCostTotal);
  const totalPengeluaranApproved = formatRupiah(submissionApprovedCostTotal);
  const summarySubmissions = [
    { title: 'Total Submission', value: submissionTotal },
    { title: 'Approved Submission', value: submissionApprovedTotal },
    { title: 'Rejected Submission', value: submissionRejectedTotal },
    {
      title: 'Pending Submission',
      value:
        submissionTotal - submissionApprovedTotal - submissionRejectedTotal,
    },
  ];
  const summaryCost = [
    {
      title: 'Monthly Approved Submission Cost',
      value: totalPengeluaranApproved,
    },
    {
      title: 'Tentative Monthly Submission Cost',
      value: totalPengeluaranKeseluruhan,
    },
  ];

  return (
    <div
      className="flex flex-col w-full"
      style={{
        padding: screenWidth >= 640 ? screenWidth * 0.02 : screenWidth * 0.09,
        gap: screenHeight >= 640 ? screenHeight * 0.02 : screenHeight * 0.05,
      }}
    >
      <div
        className="flex flex-col w-full"
        style={{ marginBottom: screenHeight * 0.05, gap: screenHeight * 0.02 }}
      >
        <p className="text-xl sm:text-xl w-fit">
          Hi {user?.fullName || 'Admin'}, <br></br>
          <span className="font-bold text-base-400">Welcome Back!</span>
        </p>
        <h1 className="text-xl sm:text-4xl font-bold text-base-300">
          Dashboard
        </h1>
        <div className="flex" style={{ gap: screenWidth * 0.02 }}>
          <div className="flex flex-col" style={{ gap: screenHeight * 0.02 }}>
            <div className="stats shadow h-full">
              {summarySubmissions.map((item) => (
                <Container2
                  className={
                    item.title == 'Total Submission'
                      ? 'bg-gradient-to-br from-cyan-500 via-cyan-400 to-cyan-100'
                      : 'bg-white'
                  }
                  title={item.title}
                  titleColor={
                    item.title == 'Total Submission'
                      ? 'text-white font-medium'
                      : 'text-black font-medium'
                  }
                  icon={
                    item.title == 'Total Submission' ? (
                      <CiStickyNote />
                    ) : item.title == 'Approved Submission' ? (
                      <BsPatchCheck />
                    ) : item.title == 'Rejected Submission' ? (
                      <MdError />
                    ) : (
                      <FaFileArrowUp />
                    )
                  }
                  iconColor={
                    item.title == 'Total Submission'
                      ? 'text-white stroke-2'
                      : item.title == 'Approved Submission'
                        ? 'text-green-600 text-2xl'
                        : item.title == 'Rejected Submission'
                          ? 'text-red-600 text-2xl'
                          : 'text-yellow-500 text-2xl'
                  }
                  amountColor={
                    item.title == 'Total Submission'
                      ? 'text-white font-semibold text-xl'
                      : item.title == 'Approved Submission'
                        ? 'text-green-600 font-semibold text-xl'
                        : item.title == 'Rejected Submission'
                          ? 'text-red-600 font-semibold text-xl'
                          : 'text-yellow-500 font-semibold text-xl'
                  }
                  amount={item.value}
                />
              ))}
            </div>
            {summaryCost.map((item) => (
              <Container1
                className="w-full"
                title={item.title}
                titleClassName="text-black text-xs font-medium"
                icon={
                  item.title == 'Monthly Approved Submission Cost' ? (
                    <FaCoins />
                  ) : (
                    <FaSpinner />
                  )
                }
                amount={item.value}
                amountClassName={
                  item.title == 'Monthly Approved Submission Cost'
                    ? 'text-2xl text-green-600 font-semibold'
                    : 'text-2xl text-yellow-500 font-semibold'
                }
                iconColor={
                  item.title == 'Monthly Approved Submission Cost'
                    ? 'text-green-600 text-2xl'
                    : 'text-yellow-500 text-2xl'
                }
              />
            ))}
          </div>
          <div className="h-full border-1 w-full rounded-sm border-base-200">
            <div className="flex justify-between pl-3 pr-3 pt-3 pb-3 items-center">
              <p>Recent Updates</p>
              <IoMdNotificationsOutline className="text-2xl" />
            </div>
            <ul className="list shadow border-base-200">
              {submissionList?.items.map((item) => (
                <RecentSubmissions
                  iconColor={
                    item.status === 'approved'
                      ? 'text-green-600'
                      : item.status === 'rejected'
                        ? 'text-red-600'
                        : 'text-yellow-500'
                  }
                  title={item.activity}
                  icon={
                    item.status === 'approved' ? (
                      <FaCheckCircle />
                    ) : item.status === 'rejected' ? (
                      <MdError />
                    ) : (
                      <FaFileArrowUp />
                    )
                  }
                  subtitle={item.approval
                    .map((approval) => approval.status)
                    .toString()}
                  date={dayjs(item.createdAt).format('DD-MMM-YYYY')}
                />
              ))}
            </ul>
          </div>
        </div>
        <div className="h-fit w-full border-base-200 border p-5 rounded-md">
          <h1>Total Submissions Chart</h1>
          <AreaChart data={submissionListGroupedByMonth} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
