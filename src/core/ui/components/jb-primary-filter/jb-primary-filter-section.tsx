import React from 'react';
import {Accordion, Box, Text} from '@mantine/core';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {IconMinus, IconPlus} from '@tabler/icons-react';
import {IJbPrimaryFilterSection} from './models/jb-primary-filter.interface';
import classes from '@core/ui/components/jb-primary-filter/styles/jb-primary-filter.module.css';
import JbLink from '@core/ui/components/jb-link/jb-link';
import useShowMore from './hooks/use-show-more';
import {useTranslations} from 'next-intl';
import {InputSchema} from '../models/input-base.type';

const JbPrimaryFilterSection: React.FC<IJbPrimaryFilterSection> = ({
	filterSectionSchema,
	isOpen,
	handleSetLatestActiveFilter
}) => {
	const t = useTranslations('filter');
	const {
		name,
		accordianLabel,
		options,
		showMoreConfig,
		component: ChildrenComponent,
		disabled
	} = filterSectionSchema;
	const defaultLimit = showMoreConfig?.defaultLimit || 5;
	const {visibleOptionsCount, showMore, showLess} = useShowMore({
		defaultLimit
	});
	const isFilterAccordionDisabled = options?.length === 0;
	const isShowLess = (): boolean => {
		return visibleOptionsCount > defaultLimit;
	};
	const renderChevron = () => {
		if (isFilterAccordionDisabled) return <></>;

		return isOpen ? <IconMinus /> : <IconPlus />;
	};

	return (
		<Accordion.Item
			value={name}
			key={name}
			className={classes.filterSectionAccordian}
		>
			<Accordion.Control
				mb={!isFilterAccordionDisabled ? 'sm' : 0}
				chevron={renderChevron()}
				className={classes.filterSectionAccordianControl}
				disabled={isFilterAccordionDisabled || disabled}
			>
				<Text c="misc.5" fz={15}>
					{t(accordianLabel)}
				</Text>
			</Accordion.Control>
			<Accordion.Panel
				py={isFilterAccordionDisabled ? 'xs' : 'md'}
				classNames={{
					content: classes.filterSectionAccordionPanelContent
				}}
			>
				{ChildrenComponent ? (
					<ChildrenComponent schema={filterSectionSchema} />
				) : (
					<JbInputsRenderer
						inputSchema={{
							...filterSectionSchema,
							options: options?.slice(0, visibleOptionsCount)
						}}
						onInputChange={(event) =>
							handleSetLatestActiveFilter({
								filterName: event?.inputName as string,
								filterSchema: event?.schema as InputSchema
							})
						}
					/>
				)}
				{options && options.length > defaultLimit && (
					<Box mt="md">
						<JbLink href="#">
							<div
								onClick={(e) => {
									e.preventDefault();
									if (isShowLess()) showLess();
									else showMore(options.length);
								}}
							>
								{isShowLess() ? t('less') : t('more')}
							</div>
						</JbLink>
					</Box>
				)}
			</Accordion.Panel>
		</Accordion.Item>
	);
};

export default JbPrimaryFilterSection;
