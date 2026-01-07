import {ScrollArea, Tabs, TabsList} from '@mantine/core';
import classes from './styles/kb-stepper-tab.module.css';
import {KbStepperTab} from '@core-adapter/_lib/components/kb-stepper-tabs/kb-stepper-tab';
import {IKbStepperTabsMobileProps} from '@core-adapter/_lib/components/kb-stepper-tabs/model/kb-stepper-tab.interface';

export const KbStepperTabMobile = ({
	scrollableRef,
	activeStep,
	tabsList,
	showCount,
	disabled,
	targetRef,
	handleTabClick,
	tabStyle,
	withAscCount
}: IKbStepperTabsMobileProps): React.ReactElement => {
	return (
		<ScrollArea scrollbarSize={8} type="auto" viewportRef={scrollableRef} classNames={classes}>
			<Tabs activateTabWithKeyboard={false} variant="unstyled" value={activeStep} classNames={classes}>
				<TabsList grow>
					{tabsList?.map((tab, index) => {
						const {_id} = tab;

						return (
							<KbStepperTab
								key={_id}
								tab={tab}
								showIcon={index !== 0}
								showCount={showCount}
								disabled={disabled || tab?.disabled}
								ref={activeStep === _id ? targetRef : undefined}
								onClick={() =>
									handleTabClick({
										stageId: _id,
										index
									})
								}
								index={index}
								tabStyle={tabStyle}
								withAscCount={withAscCount}
							/>
						);
					})}
				</TabsList>
			</Tabs>
		</ScrollArea>
	);
};
