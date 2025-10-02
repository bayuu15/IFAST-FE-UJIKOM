import Input from '@/components/ui/InputField';
import Pagination from '@/components/ui/Pagination';

import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import submissionStore from '../store/submissions.store';
import { submissionType } from '@/restApi/utils/submission';
import { formatDateTime } from '@/helpers/formatDate';
import { formatRupiah } from '@/helpers/formatRupiah';
import { BsPencil, BsTrash } from 'react-icons/bs';

import { CiViewList } from 'react-icons/ci';
import { useNavigate } from 'react-router-dom';
import { listed } from '@/constant/listed';
import dayjs from 'dayjs';
import { deleteSubmissions } from '@/restApi/submission.api';
import userStore from '@/store/user.store';

const SubmissionsList = () => {
  const { submissionList, getAllSubmission, role, userId } = submissionStore();
  const { allUser, userList } = userStore();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(
    dayjs().startOf('year').format('YYYY-MM-DD')
  );
  const [endDate, setEndDate] = useState<string>(
    dayjs().endOf('year').format('YYYY-MM-DD')
  );
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [triger, setTriger] = useState<boolean>(false);

  const navigate = useNavigate();

  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=activity:${search}&gte=createdAt:${startDate}&lte=createdAt:${endDate}`;
    getAllSubmission(payload);
  }, [
    itemsPerPage,
    currentPage,
    search,
    startDate,
    endDate,
    getAllSubmission,
    role,
    userId,
  ]);

  useEffect(() => {
    allUser();
  }, [allUser, triger]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  const handleDetail = (id: string) => {
    navigate(`${listed.submissionDetail}?id=${id}`);
  };

  const handleDelete = async (id: string) => {
    await deleteSubmissions(id);
    setTriger(!triger);
  };

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <p className="text-2xl font-bold">Submission List</p>
          <p className="text-sm">View and manage your Submission records</p>
        </div>

        {/* Filter */}
        <div className="mt-3 flex justify-between bg-base-100 p-3 rounded shadow">
          <div className="flex gap-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">From</legend>
              <Input
                type="date"
                value={startDate}
                defaultValue={dayjs().subtract(1, 'month').format('YYYY-MM-DD')}
                onChange={(e) =>
                  setStartDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">To</legend>
              <Input
                type="date"
                defaultValue={dayjs().format('YYYY-MM-DD')}
                value={endDate}
                onChange={(e) =>
                  setEndDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>
          </div>
          <div className="flex gap-2 items-end">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Search</legend>
              <Input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </fieldset>

            <button className="btn btn-accent mb-1">
              <Download />
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-3 flex flex-col bg-base-100 p-3 rounded shadow">
          <div className="overflow-x-auto w-full">
            <table className="table table-auto table-zebra sm:table-fixed w-full">
              <thead>
                <tr>
                  <th className="w-10">No</th>
                  <th>Number</th>
                  <th>Aplicant</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Last Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissionList?.items
                  .filter(
                    (item) => item.status != 'DRAFT' && item.type.code === 'F5'
                  )
                  .map((item: submissionType, i: number) => (
                    <tr key={i}>
                      <th>{i + 1}</th>
                      <td>{item.number}</td>
                      <td>
                        {
                          userList?.items.find(
                            (user) => user.id === item.userId
                          )?.fullName
                        }
                      </td>
                      <td>{formatDateTime(item.date)}</td>
                      <td>{formatRupiah(item.totalAmount)}</td>
                      <td>
                        {item.status === 'DRAFT' && (
                          <button className="btn btn-xs btn-info btn-dash">
                            {item.status}
                          </button>
                        )}
                        {item.status !== 'DRAFT' && (
                          <button
                            className={`btn btn-xs btn-dash ${
                              item?.approval[0]?.status === 'REJECT'
                                ? 'btn-error'
                                : 'btn-accent'
                            }`}
                          >{`${item?.approval[0]?.status} ${
                            item.approval[0]?.status === 'APPROVED'
                              ? ''
                              : ` by ${item?.approval[0]?.requiredRole}`
                          }`}</button>
                        )}
                      </td>
                      <td>
                        <div className="flex">
                          <button
                            className="btn btn-sm btn-ghost tooltip tooltip-info"
                            data-tip="detail submission"
                            onClick={() => handleDetail(item.id)}
                          >
                            <CiViewList />
                          </button>
                          <button
                            className={`btn btn-sm btn-ghost tooltip tooltip-warning ${
                              item.status !== 'DRAFT' ? 'btn-disabled' : ''
                            }`}
                            data-tip="edit"
                          >
                            <BsPencil />
                          </button>
                          <button
                            className={`btn btn-sm btn-ghost tooltip tooltip-error ${
                              item.status !== 'DRAFT' ? 'btn-disabled' : ''
                            }`}
                            onClick={() => handleDelete(item.id)}
                            data-tip="delete"
                          >
                            <BsTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="w-full mt-5 flex justify-end">
            <Pagination
              totalItems={submissionList?.total_items ?? 0}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SubmissionsList;
