import {Stack} from '@mantine/core';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

const InterviewCustomDuration = ({
	interviewCustomDurationSchema
}: {
	interviewCustomDurationSchema: InputSchema[];
}): React.ReactNode => {
	return (
		<Stack px={0}>
			{interviewCustomDurationSchema?.map((input) => {
				return (
					<JbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Stack>
	);
};

export default InterviewCustomDuration;
