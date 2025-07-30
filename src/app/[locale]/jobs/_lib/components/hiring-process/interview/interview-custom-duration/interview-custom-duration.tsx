import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';

const InterviewCustomDuration = ({
	interviewCustomDurationSchema
}: {
	interviewCustomDurationSchema: InputSchema[];
}): React.ReactNode => {
	return (
		<Stack px={0}>
			{interviewCustomDurationSchema?.map((input) => {
				return (
					<KbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Stack>
	);
};

export default InterviewCustomDuration;
