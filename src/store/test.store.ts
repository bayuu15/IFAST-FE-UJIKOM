import { getAllSubmission } from '@/restApi/submission.api';
import getErrorMessage from '@/restApi/helper.api';
import { groupBy } from 'lodash';
import dayjs from 'dayjs';

const getSubmissionEachMonth = async (payload?: string) => {
  try {
    const response = await getAllSubmission(payload);
    const submissions = response.data.items;
    const groupByMonth = groupBy(submissions, (item) =>
      dayjs(item.createdAt).format('YYYY-MM')
    );
    return groupByMonth;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

console.log(await getSubmissionEachMonth());
