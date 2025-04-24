import {ITranslateFunction} from '@/core/models/translation.interface';
import {IInterviewHistoryDoc} from '@jobs/_lib/models/hiring-process/interview.interface';
import {MouseEventHandler} from 'react';

export interface IInterviewPrimaryAction {
	handleShowHistory?: MouseEventHandler<HTMLButtonElement>;
	handleCancel?: MouseEventHandler<HTMLButtonElement>;
	handleInterviewRescheduleRequest?: MouseEventHandler<HTMLButtonElement>;
	interviewHistory?: IInterviewHistoryDoc[] | undefined;
	hasActiveInterview?: boolean;
	showHistoryList?: boolean;
	rescheduleMode?: boolean;
	disabled?: boolean;
	submitLoading?: boolean;
}

export interface IInterviewPrimaryActionHook extends IInterviewPrimaryAction {
	t: ITranslateFunction;
}
