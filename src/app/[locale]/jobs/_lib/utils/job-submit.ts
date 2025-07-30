import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {ITranslatedEntity} from '@bloovo/web-core/ui';

export const redirectToJobListPage = ({
	router
}: {
	router: AppRouterInstance;
}): void => {
	router.back();
};

export const getJobStatusId = ({
	jobStatus,
	statusName
}: {
	jobStatus?: ITranslatedEntity[];
	statusName: string;
}): string | undefined => {
	return jobStatus?.find((item) => {
		return item.name === statusName;
	})?._id;
};
