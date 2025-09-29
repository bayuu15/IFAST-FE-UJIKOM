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
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import { deleteSubmissions } from '@/restApi/submission.api';
import { IoMdClose } from 'react-icons/io';
import userStore from '@/store/user.store';

interface type {
  label: string;
  value: string;
}
const SubmissionsList = () => {
  dayjs.extend(isSameOrBefore);
  dayjs.extend(isSameOrAfter);
  const { userList, allUser } = userStore();
  const recentRole = localStorage.getItem('role');
  const userId = localStorage.getItem('userId');
  const [selectedId, setSelectedId] = useState<string>();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const { typeSubmission, getAllType } = typeStore();
  const { projectList, getAllProject } = projectStore();
  const {
    submissionList,
    getAllSubmission,
    createSubmission,
    getOneSubmission,
    submissionData,
    updateSubmission,
  } = submissionStore();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [startDate, setStartDate] = useState<string>(
    dayjs().startOf('year').format('YYYY-MMMM-DD')
  );
  const [endDate, setEndDate] = useState<string>(
    dayjs().endOf('year').format('YYYY-MMMM-DD')
  );
  const [search, setSearch] = useState<string>('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [triger, setTriger] = useState<boolean>(false);
  const [dataType, setDataType] = useState<type[]>([]);
  const data = submissionList?.items;
  const [dataProject, setDataProject] = useState<type[]>([]);
  const [dataSubmission, setDataSubmission] = useState<
    submissionType[] | undefined
  >(data);
  const navigate = useNavigate();

  useEffect(() => {
    const payload: string = `limit=${itemsPerPage}&page=${currentPage}&search=activity:${search}`;
    getAllType();
    getAllSubmission(payload);
    allUser();
    getAllProject();
  }, [
    itemsPerPage,
    currentPage,
    search,
    triger,
    getAllSubmission,
    getAllType,
    recentRole,
    userId,
    allUser,
    getAllProject,
  ]);

  useEffect(() => {
    if (typeSubmission) {
      const type = typeSubmission.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDataType(type);
    }
    if (projectList) {
      const project = projectList.items.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setDataProject(project);
    }
  }, [typeSubmission, projectList]);

  useEffect(() => {
    if (!submissionList?.items) {
      setDataSubmission([]);
      return;
    }

    const start = startDate ? dayjs(startDate) : dayjs().startOf('year');
    const end = endDate ? dayjs(endDate) : dayjs().endOf('year');

    const filterData = submissionList.items.filter((item) => {
      const itemDate = dayjs(item.date);

      if (selectedType) {
        return (
          itemDate.isSameOrAfter(start, 'day') &&
          itemDate.isSameOrBefore(end, 'day') &&
          item.typeId === selectedType
        );
      }

      return (
        itemDate.isSameOrAfter(start, 'day') &&
        itemDate.isSameOrBefore(end, 'day')
      );
    });

    setDataSubmission(filterData);
  }, [submissionList, startDate, endDate, selectedType]);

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
  }, [submissionData, selectedId]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  const handleTriger = async () => {
    setSelectedId('');
    const payload: string = `limit=50`;
    await getAllProject(payload);
    openModal('submission');
  };

  const handleEdit = async (id?: string) => {
    setSelectedId(id); // simpan dulu id
    await getOneSubmission(id); // setelah ini, submissionData akan update
    openModal('submission'); // form akan otomatis ke-reset via useEffect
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

  const onSubmit: SubmitHandler<addSubmission> = async (value) => {
    reset({
      projectId: '',
      date: '',
      activity: '',
      description: '',
      typeId: '',
    });
    const data = { ...value, status: 'DRAFT' };
    await createSubmission(data);
    closeModal('submission');
    setTriger(!triger);
  };

  const onEditSubmit: SubmitHandler<addSubmission> = async (value) => {
    reset({
      projectId: '',
      date: '',
      activity: '',
      description: '',
      typeId: '',
    });
    await updateSubmission(selectedId, value);
    closeModal('submission');
    setTriger(!triger);
  };

  const handleDetail = (id: string) => {
    navigate(`${listed.submissionDetail}?id=${id}`);
  };

  const handleDelete = async (id: string) => {
    await deleteSubmissions(id);
    setTriger((prev) => !prev);
  };

  const handleClose = () => {
    closeModal('submission');
    reset({
      projectId: '',
      date: '',
      activity: '',
      description: '',
      typeId: '',
    });
  };

  return (
    <>
      <div className="w-full p-3">
        <div className="w-full">
          <p className="text-2xl font-bold">Submission List</p>
          <p className="text-sm">View and manage your Submisstion records</p>
        </div>
        <div className="mt-3 flex justify-between bg-base-100 p-3 rounded shadow">
          <div className="flex gap-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">from</legend>
              <Input
                type="date"
                onChange={(e) =>
                  setStartDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">to</legend>
              <Input
                type="date"
                onChange={(e) =>
                  setEndDate(dayjs(e.target.value).format('YYYY-MM-DD'))
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">type</legend>
              <Select
                data={dataType}
                className="w-full"
                placeholder="Type"
                onChange={(e) => setSelectedType(e.target.value)}
              />
            </fieldset>
          </div>
          <div className="flex gap-2 items-end">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Cari</legend>
              <Input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </fieldset>
            <button
              className="btn btn-secondary mb-1"
              onClick={() => handleTriger()}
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
        <div className="mt-3 flex flex-col bg-base-100 p-3 rounded shadow">
          <div className="overflow-x-auto w-full">
            <table className="table table-auto table-zebra sm:table-fixed w-full">
              <thead>
                <tr>
                  <th className="w-10">No</th>
                  <th>Number</th>
                  <th>Applicant Name</th>
                  <th>Project Name</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Last Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {dataSubmission?.map((item: submissionType, i: number) => (
                  <tr key={i}>
                    <th>{i + 1}</th>
                    <td>{item.number}</td>
                    <td>
                      {userList?.items.find((user) => user.id === item.userId)
                        ?.fullName || 'No Name'}
                    </td>
                    <td>
                      {projectList?.items.find(
                        (project) => project.id === item.projectId
                      )?.name || 'No Project'}
                    </td>
                    <td>{formatDateTime(item.date)}</td>
                    <td>{formatRupiah(item.totalAmount)}</td>
                    <td>
                      <button
                        className={`btn btn-soft ${item.status === 'PENDING' ? 'btn-warning' : item.status.match(/APPROVED/i) ? `btn-success` : item.status.match(/REJECTED/i) ? `btn-error` : `btn-info`}`}
                      >
                        {item.status}
                      </button>
                    </td>
                    <td>
                      <div className="flex">
                        <button
                          className={`btn btn-sm  btn-ghost tooltip tooltip-info`}
                          data-tip="detail submission"
                          onClick={() => handleDetail(item.id)}
                        >
                          <CiViewList />
                        </button>
                        <button
                          className={`btn btn-sm  btn-ghost tooltip tooltip-warning ${
                            item.status !== 'DRAFT' ? 'btn-disabled' : ''
                          }`}
                          data-tip="edit"
                          onClick={() => {
                            handleEdit(item.id);
                            setSelectedId(item.id);
                          }}
                        >
                          <BsPencil />
                        </button>

                        <button
                          className={`btn btn-sm  btn-ghost tooltip tooltip-error ${
                            item.status !== 'DRAFT' ? 'btn-disabled' : ''
                          }`}
                          data-tip="delete"
                          onClick={() => handleDelete(item.id)}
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

      <Modal id="submission">
        <div className="w-full flex justify-end text-right">
          <button onClick={() => handleClose()}>
            <IoMdClose className="text-3xl cursor-pointer" />
          </button>
        </div>
        <span className="text-lg font-bold">
          {selectedId ? 'Edit Submission' : 'New Submission'}
        </span>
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
            className="btn bg-cyan-500 text-white btn-medium"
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
