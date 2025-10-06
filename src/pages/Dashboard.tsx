import AreaChart from '@/components/ui/areaChart';
import dayjs from 'dayjs';
import { Container1, Container2 } from '@/components/ui/container';
import RecentSubmissions from '@/components/ui/recentSubmissions';
import { BsPatchCheck } from 'react-icons/bs';
import { CiStickyNote } from 'react-icons/ci';
import { FaCheckCircle } from 'react-icons/fa';
import { FaCoins, FaFileArrowUp, FaSpinner } from 'react-icons/fa6';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { MdError } from 'react-icons/md';
import submissionStore from '@/store/submissions.store';
import { useEffect } from 'react';
import userStore from '@/store/user.store';
import { formatRupiah } from '@/helpers/formatRupiah';
import { GoIssueDraft } from 'react-icons/go';
const Dashboard = () => {
  const { userList, allUser } = userStore();
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const {
    getAllSubmission,
    getSubmissionGroupedByDay,
    submissionList,
    submissionListGroupedByDay,
    role,
    userId,
  } = submissionStore();

  useEffect(() => {
    getAllSubmission();
    getSubmissionGroupedByDay();

    allUser();
  }, [allUser, getSubmissionGroupedByDay, getAllSubmission, userId, role]);

  const totalAmountApprovedSubmissions = submissionList?.items
    .filter((item) => item.status === 'APPROVED by ALL')
    .reduce((acc, item) => acc + item.totalAmount, 0);

  const totalTentativeAmount = submissionList?.items
    .filter(
      (item) => item.status != 'APPROVED by ALL' && item.status != 'DRAFT'
    )
    .reduce((acc, item) => acc + item.totalAmount, 0);

  const totalSubmission = submissionList?.items.filter(
    (item) => item.status != 'DRAFT' && item.userId === userId
  ).length;

  const totalPending = submissionList?.items.filter(
    (item) => item.status.match(/PENDING/i) && item.userId === userId
  ).length;

  const totalApproved = submissionList?.items.filter(
    (item) => item.status === 'APPROVED by ALL' && item.userId === userId
  ).length;

  const totalRejected = submissionList?.items.filter(
    (item) =>
      item.status.match(/Rejected/i) &&
      item.userId === localStorage.getItem('userId')
  ).length;

  const costSummary = [
    {
      title: 'Total Approved Submissions',
      value: formatRupiah(totalAmountApprovedSubmissions || 0),
    },
    {
      title: 'Total Tentative Submissions',
      value: formatRupiah(totalTentativeAmount || 0),
    },
  ];

  const summarySubmissions = [
    {
      title: 'Total Submissions',
      value: totalSubmission,
    },
    {
      title: 'Pending Submissions',
      value: totalPending,
    },
    {
      title: 'Approved Submissions',
      value: totalApproved,
    },
    {
      title: 'Rejected Submissions',
      value: totalRejected,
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
          Hi{' '}
          {userList?.items.find(
            (user) => user.id === localStorage.getItem('userId')
          )?.fullName || 'Admin'}
          , <br></br>
          <span className="font-bold text-base-400"> Welcome Back!</span>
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
                    item.title == 'Total Submissions'
                      ? 'bg-gradient-to-br from-cyan-500 via-cyan-400 to-cyan-100'
                      : 'bg-white'
                  }
                  title={item.title}
                  titleColor={
                    item.title == 'Total Submissions'
                      ? 'text-white font-medium'
                      : 'text-black font-medium'
                  }
                  icon={
                    item.title == 'Total Submissions' ? (
                      <CiStickyNote />
                    ) : item.title == 'Approved Submissions' ? (
                      <BsPatchCheck />
                    ) : item.title == 'Rejected Submissions' ? (
                      <MdError />
                    ) : (
                      <FaFileArrowUp />
                    )
                  }
                  iconColor={
                    item.title == 'Total Submissions'
                      ? 'text-white stroke-2'
                      : item.title == 'Approved Submissions'
                        ? 'text-green-600 text-2xl'
                        : item.title == 'Rejected Submissions'
                          ? 'text-red-600 text-2xl'
                          : 'text-yellow-500 text-2xl'
                  }
                  amountColor={
                    item.title == 'Total Submissions'
                      ? 'text-white font-semibold text-xl'
                      : item.title == 'Approved Submissions'
                        ? 'text-green-600 font-semibold text-xl'
                        : item.title == 'Rejected Submissions'
                          ? 'text-red-600 font-semibold text-xl'
                          : 'text-yellow-500 font-semibold text-xl'
                  }
                  amount={item.value}
                />
              ))}
            </div>
            {costSummary.map((item) => (
              <Container1
                className="w-full"
                title={item.title}
                titleClassName="text-black text-xs font-medium"
                icon={
                  item.title == 'Total Approved Submissions' ? (
                    <FaCoins />
                  ) : (
                    <FaSpinner />
                  )
                }
                amount={item.value}
                amountClassName={
                  item.title == 'Total Approved Submissions'
                    ? 'text-2xl text-green-600 font-semibold'
                    : 'text-2xl text-yellow-500 font-semibold'
                }
                iconColor={
                  item.title == 'Total Approved Submissions'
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
              {submissionList?.items.map(
                (item, index) =>
                  index < 3 && (
                    <RecentSubmissions
                      iconColor={
                        item.status.match(/APPROVED/i)
                          ? 'text-green-600'
                          : item.status.match(/REJECTED by/i)
                            ? 'text-red-600'
                            : item.status.match(/PENDING by/i)
                              ? 'text-yellow-500'
                              : 'text-gray-500'
                      }
                      title={item.activity}
                      icon={
                        item.status.match(/APPROVED /i) ? (
                          <FaCheckCircle />
                        ) : item.status.match(/REJECTED by/i) ? (
                          <MdError />
                        ) : item.status.match(/PENDING by/i) ? (
                          <FaFileArrowUp />
                        ) : (
                          <GoIssueDraft />
                        )
                      }
                      subtitle={item.status}
                      date={dayjs(item.createdAt).format('DD-MMM-YYYY')}
                    />
                  )
              )}
            </ul>
          </div>
        </div>
        <div className="h-fullw-full border-base-200 border p-5 rounded-md">
          <h1>Total Submissions Chart</h1>
          <div className="h-72">
            <AreaChart data={submissionListGroupedByDay} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
