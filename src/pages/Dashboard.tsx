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
import { useEffect, useState } from 'react';
import userStore from '@/store/user.store';
import { getAllSubmission } from '@/restApi/submission.api';
import { submissionType } from '@/restApi/utils/submission';
import { RiDraftFill } from 'react-icons/ri';

const Dashboard = () => {
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const [recentUpdates, setRecentUpdates] = useState<submissionType[]>([]);
  const [totalSubmission, setTotalSubmission] = useState<number>(0);

  const { user } = userStore();
  const {
    totalApprovedSubmissions,
    totalPendingSubmissions,
    totalRejectedSubmissions,
    getTotalAmountApprovedSubmissions,
    getTotalAmountTentativeSubmissions,
    getTotalApprovedSubmissions,
    getTotalPendingSubmissions,
    getTotalRejectedSubmissions,
    totalAmountApprovedSubmission,
    totalAmountTentativeSubmission,
    submissionListGroupedByDay,
    getSubmissionGroupedByDay,
    getTotalDraftSubmission,
  } = submissionStore();

  const recentActivities = async () => {
    try {
      const res = await getAllSubmission('limit=3');
      const data = res.data.items;
      setRecentUpdates(data);
    } catch (error) {
      console.error(error);
    }
  };

  const getTotalSubmission = async () => {
    try {
      const res = await getAllSubmission();
      const data = res.data.items.filter(
        (item) => item.status != 'DRAFT'
      ).length;
      setTotalSubmission(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getTotalDraftSubmission();
    getSubmissionGroupedByDay();
    getAllSubmission();
    getTotalAmountApprovedSubmissions();
    getTotalAmountTentativeSubmissions();
    getTotalApprovedSubmissions();
    getTotalPendingSubmissions();
    getTotalRejectedSubmissions();
    recentActivities();
    getTotalSubmission();
  }, [
    getTotalDraftSubmission,
    getSubmissionGroupedByDay,
    getTotalAmountApprovedSubmissions,
    getTotalAmountTentativeSubmissions,
    getTotalApprovedSubmissions,
    getTotalPendingSubmissions,
    getTotalRejectedSubmissions,
  ]);

  const totalPengeluaranKeseluruhan = formatRupiah(
    totalAmountTentativeSubmission
  );
  const totalPengeluaranApproved = formatRupiah(totalAmountApprovedSubmission);
  const summarySubmissions = [
    { title: 'Total Submission', value: totalSubmission },
    { title: 'Approved Submission', value: totalApprovedSubmissions },
    { title: 'Rejected Submission', value: totalRejectedSubmissions },
    {
      title: 'Pending Submission',
      value: totalPendingSubmissions,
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
        <div
          className="flex sm:flex-row flex-col"
          style={{ gap: screenWidth * 0.02 }}
        >
          <div className="flex flex-col" style={{ gap: screenHeight * 0.02 }}>
            <div className="stats shadow h-full flex flex-col sm:flex-row">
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
          <div className=" border-1 w-full rounded-sm border-base-200 p-1">
            <div className="flex justify-between pl-3 pr-3 pt-3 pb-3 items-center">
              <p className="font-semibold">Recent Updates</p>
              <IoMdNotificationsOutline className="text-2xl" />
            </div>
            <ul className="list shadow border-base-200">
              {recentUpdates?.map((item) => (
                <RecentSubmissions
                  iconColor={
                    item.status.match(/Approved/i)
                      ? 'text-green-600'
                      : item.status.match(/Rejected/i)
                        ? 'text-red-600'
                        : item.status == 'Pending'
                          ? 'text-yellow-500'
                          : 'text-gray-500'
                  }
                  title={item.activity}
                  icon={
                    item.status.match(/Approved/i) ? (
                      <FaCheckCircle />
                    ) : item.status.match(/Rejected/i) ? (
                      <MdError />
                    ) : item.status == 'Pending' ? (
                      <FaFileArrowUp />
                    ) : (
                      <RiDraftFill />
                    )
                  }
                  subtitle={item.status}
                  date={dayjs(item.createdAt).format('DD-MMM-YYYY')}
                />
              ))}
            </ul>
          </div>
        </div>
        <div className="h-fullw-full border-base-200 border p-5 rounded-md">
          <h1>Total Submissions Chart</h1>
          <AreaChart data={submissionListGroupedByDay} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
