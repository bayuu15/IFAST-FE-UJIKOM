import Input from '@/components/ui/InputField';
import Pagination from '@/components/ui/Pagination';
import Select from '@/components/ui/Select';
import { Download, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import typeStore from '../../store/typeSubmission.store';
import submissionStore from '../../store/submissions.store';
import projectStore from '../../store/project.store';
import { submissionType } from '@/restApi/utils/submission';
import { formatDateTime } from '@/helpers/formatDate';
import { formatRupiah } from '@/helpers/formatRupiah';
import { BsPencil, BsTrash } from 'react-icons/bs';
import Modal, { closeModal, openModal } from '@/components/ui/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addSubmission } from '@/type/submission';
import { addSubmissionShcema } from '@/schema/submission';
import { CiViewList } from 'react-icons/ci';
import { useNavigate } from 'react-router-dom';
import { listed } from '@/constant/listed';
import dayjs from 'dayjs';
import { deleteSubmissions } from '@/restApi/submission.api';
import userStore from '@/store/user.store';
import { IoMdClose } from 'react-icons/io';
import { VscGitPullRequestDraft } from 'react-icons/vsc';

interface type {
  label: string;
  value: string;
}

const SubmissionsList = () => {
  const { typeSubmission, getAllType } = typeStore();
  const { userList, allUser } = userStore();
  const { projectList, getAllProject } = projectStore();
  const {
    submissionList,
    getAllSubmission,
    createSubmission,
    updateSubmission,
    getOneSubmission,
    submissionData,
    approveSubmissions,
    userId,
    setOnlyMine,
    onlyMine,
    setOnlyNeedApproval,
    onlyNeedApproval,
    role,
    showAllSubmissions,
    setShowAllSubmissions,
  } = submissionStore();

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
  const [dataType, setDataType] = useState<type[]>([]);
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [dataProject, setDataProject] = useState<type[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=activity:${search}&gte=date:${startDate}&lte=date:${endDate}&${selectedType !== 'ALL' ? `&where=typeId:${selectedType}` : ''}`;
    getAllSubmission(payload);
  }, [
    triger,
    getAllSubmission,
    selectedType,
    itemsPerPage,
    currentPage,
    search,
    startDate,
    endDate,
  ]);

  useEffect(() => {
    getAllType();
    allUser();
  }, [
    getAllType,
    allUser,
    selectedType,
    itemsPerPage,
    currentPage,
    search,
    startDate,
    endDate,
    triger,
  ]);

  useEffect(() => {
    if (typeSubmission) {
      const type = typeSubmission.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));

      const finalData = [
        {
          label: 'ALL',
          value: 'ALL',
        },
        ...type,
      ];
      setDataType(finalData);
    }
    if (projectList) {
      const project = projectList.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDataProject(project);
    }
  }, [typeSubmission, projectList]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<addSubmission>({
    defaultValues: {
      projectId: '',
      date: '',
      activity: '',
      description: '',
      typeId: '',
    },
    resolver: yupResolver(addSubmissionShcema),
  });

  useEffect(() => {
    if (submissionData && selectedId) {
      reset({
        projectId: submissionData.projectId,
        date: submissionData.date,
        activity: submissionData.activity,
        description: submissionData.description,
        typeId: submissionData.typeId,
      });
    }
  }, [submissionData, selectedId, reset]);

  const onSubmit: SubmitHandler<addSubmission> = async (value) => {
    const data = { ...value, status: 'DRAFT' };
    await createSubmission(data);
    setTriger(!triger);
    closeModal('submission');
    reset();
  };

  const onEditSubmit: SubmitHandler<addSubmission> = async (value) => {
    setTriger(!triger);
    await updateSubmission(selectedId, value);
    closeModal('submission');
  };

  const handleAddTriger = async () => {
    setSelectedId('');
    reset({
      projectId: '',
      date: '',
      activity: '',
      description: '',
      typeId: '',
    });
    const payload: string = `limit=50`;
    await getAllProject(payload);
    openModal('submission');
  };

  const handleEditSubmission = async (id: string) => {
    setSelectedId(id);
    const payload: string = 'limit=50';
    await getAllProject(payload);
    await getOneSubmission(id);

    openModal('submission');
  };

  const handleCloseModal = () => {
    setTriger(!triger);
    closeModal('submission');
  };

  const handleDetail = (id: string) => {
    navigate(`${listed.submissionDetail}?id=${id}`);
  };

  const handleDelete = async (id: string) => {
    await deleteSubmissions(id);
    setTriger((prev) => !prev);
  };

  const handleApproved = async (id: string) => {
    await approveSubmissions(id);
    setTriger((prev) => !prev);
    console.log('Approved');
  };

  const handleShowOnlyYours = async () => {
    setShowAllSubmissions(false);
    setOnlyMine(!onlyMine);
    setOnlyNeedApproval(false);
    setTriger((prev) => !prev);
  };

  const handleShowOnlyNeedApproval = async () => {
    setShowAllSubmissions(false);
    setOnlyNeedApproval(!onlyNeedApproval);
    setOnlyMine(false);
    setTriger((prev) => !prev);
  };

  const handleShowAll = async () => {
    setShowAllSubmissions(!showAllSubmissions);
    setOnlyMine(false);
    setOnlyNeedApproval(false);
    setTriger((prev) => !prev);
  };

  const filterOptions = [
    {
      label: 'ALL',
      value: 'ALL',
      handle: handleShowAll,
      status: showAllSubmissions,
      onClick: handleShowAll,
    },
    {
      label: 'Only Yours',
      value: 'ONLY YOURS',
      handle: handleShowOnlyYours,
      status: onlyMine,
      onClick: handleShowOnlyYours,
    },
    {
      label: 'Only Need Your Approval',
      value: 'ONLY NEED YOUR APPROVAL',
      handle: handleShowOnlyNeedApproval,
      status: onlyNeedApproval,
      onClick: handleShowOnlyNeedApproval,
    },
  ];

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <p className="text-2xl font-bold">Submission List</p>
          <p className="text-sm">View and manage your Submission records</p>
        </div>

        {/* Filter */}
        <div className="mt-3 flex items-baseline justify-between content-baseline  bg-base-100 p-3 rounded shadow">
          <div className="flex  items-center  justify-center gap-2">
            <fieldset className="fieldset">
              <Input
                type="date"
                value={startDate}
                defaultValue={dayjs().subtract(1, 'month').format('YYYY-MM-DD')}
                onChange={(e) =>
                  setStartDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>
            <p> -</p>
            <fieldset className="fieldset">
              <Input
                type="date"
                defaultValue={dayjs().format('YYYY-MM-DD')}
                value={endDate}
                onChange={(e) =>
                  setEndDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>

            <div className="dropdown dropdown-start w-max">
              <div
                tabIndex={0}
                role="button"
                className="btn m-1 w-max rounded-full bg-cyan-500 text-white font-bold"
              >
                <VscGitPullRequestDraft />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-max p-2 gap-4 shadow-sm"
              >
                {role != 'ADMIN' ? (
                  <li>
                    <p className="font-bold">Submission List</p>
                  </li>
                ) : null}
                {role != 'ADMIN' ? (
                  <div className="flex w-full gap-8 bg-gray-50 border-1 border-gray-200 p-2 rounded-field">
                    {filterOptions.map((option) => (
                      <button key={option.value}>
                        <button
                          className={`ease-in duration-300 hover:bg-cyan-100 w-full text-left p-2 rounded-full ${option.status === true ? 'bg-cyan-500 font-medium text-white' : ''}`}
                          onClick={option.onClick}
                        >
                          {option.label}
                        </button>
                      </button>
                    ))}
                  </div>
                ) : null}
                <li className="w-full gap-2">
                  <p className="font-bold">Select Type</p>
                  <select
                    className="w-full bg-white"
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    {dataType.map((type) => (
                      <option key={type.label} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </li>
              </ul>
            </div>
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
            <button
              className="btn btn-secondary mb-1"
              onClick={handleAddTriger}
            >
              <Plus />
              Add
            </button>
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
                  <th>Applicant</th>
                  <th>Project Name</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Last Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissionList?.items.map(
                  (item: submissionType, i: number) => (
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
                      <td>{item.activity}</td>
                      <td>{formatDateTime(item.date)}</td>
                      <td>{formatRupiah(item.totalAmount)}</td>
                      <td>
                        <button
                          disabled={role === 'ADMIN'}
                          className={`{
                            ${
                              item.status.match(/APPROVED/i)
                                ? 'btn btn-soft btn-success'
                                : item.status.match(/REJECTED/i)
                                  ? 'btn btn-soft btn-error'
                                  : item.status.match(/PENDING/i)
                                    ? 'btn btn-soft btn-warning'
                                    : 'btn btn-soft btn-info'
                            }
                          }`}
                          onClick={() => {
                            const approvalId = item.approval.find(
                              (appr) => appr.approverId === userId
                            )?.id;

                            console.log(approvalId);
                            if (approvalId) {
                              handleApproved(approvalId);
                            }
                          }}
                        >
                          {item.status}
                        </button>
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
                            onClick={() => {
                              handleEditSubmission(item.id);
                              setSelectedType(item.type.code);
                            }}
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
                  )
                )}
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

      <Modal id="submission">
        <div
          className="w-full flex justify-end text-2xl cursor-pointer"
          onClick={() => handleCloseModal()}
        >
          <IoMdClose />
        </div>
        <span className="text-lg font-bold">Submission</span>
        <div className="mt-3">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Type</legend>
            <Select
              data={dataType}
              className="w-full"
              placeholder="Type"
              error={errors?.typeId}
              {...register('typeId')}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Project</legend>
            <Select
              data={dataProject}
              className="w-full"
              placeholder="Project"
              error={errors?.projectId}
              {...register('projectId')}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Date</legend>
            <Input
              type="date"
              placeholder="Date"
              error={errors?.date}
              {...register('date')}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Activity</legend>
            <Input
              type="text"
              placeholder="Activity"
              error={errors?.activity}
              {...register('activity')}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Description</legend>
            <textarea
              className={`textarea w-full ${
                errors.description && 'border-red-500'
              }`}
              placeholder="Description"
              {...register('description')}
            />
            {errors.description && (
              <span className="text-red-500">{errors.description.message}</span>
            )}
          </fieldset>
        </div>
        <div className="w-full flex justify-end gap-3 mt-5">
          <button
            className="btn bg-cyan-500 p-4  text-white btn-sm"
            onClick={
              selectedId ? handleSubmit(onEditSubmit) : handleSubmit(onSubmit)
            }
          >
            {selectedId ? 'Update' : 'Submit'}
          </button>
        </div>
      </Modal>
    </>
  );
};

export default SubmissionsList;
