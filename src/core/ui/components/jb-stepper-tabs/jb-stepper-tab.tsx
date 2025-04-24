import {TabsTab, Text} from '@mantine/core';
import {IconTriangleFilled} from '@tabler/icons-react';
import {IJbStepperTab} from '../jb-stepper/models/stepper-tab.interface';
import {forwardRef} from 'react';

// ForwardRef with proper typing
const JbStepperTab = forwardRef<
	HTMLButtonElement,
	{
		tab: IJbStepperTab;
		showIcon: boolean;
		disabled?: boolean;
		showCount?: boolean;
		onClick?: ({stageId}: {stageId: string}) => void;
			}
			>(function JBStepperTab(
				{tab: {label, count, _id}, showIcon, disabled, showCount, onClick},
				ref
			) {
				const handleTabClicked = () => {
					if (onClick) {
						onClick({stageId: _id});
					}
				};

				return (
					<TabsTab
						onClick={handleTabClicked}
						value={_id}
						leftSection={showIcon && <IconTriangleFilled />}
						disabled={disabled}
						ref={ref}
					>
						<Text fz={12} fw={600}>
							{label}
						</Text>
						{showCount && <Text fw={600}>{count || 0}</Text>}
					</TabsTab>
				);
			});

export default JbStepperTab;
