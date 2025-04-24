import React, {ReactNode} from 'react';
import {Card, Grid, GridCol, Title, Text, Input} from '@mantine/core';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const SubmitJobFormCard = ({
	schema,
	submitJobFormCardClassName,
	isTitleWithAstrict
}: {
	schema: {
		title: string;
		fields: InputSchema[];
	};
	submitJobFormCardClassName?: string;
	isTitleWithAstrict?: boolean;
}): ReactNode => {
	const {title, fields} = schema;

	return (
		<Card
			style={{overflow: 'visible'}}
			className={submitJobFormCardClassName}
		>
			<Title mb="sm" order={6}>
				{title}
				{isTitleWithAstrict && (
					<Text
						ms="xs"
						component="span"
						aria-hidden="true"
						c={LAYOUT_COLORS.DANGER_COLOR}
					>
						*
					</Text>
				)}
			</Title>

			<Grid>
				{fields.map(({component: Component, ...field}) => {
					return (
						<GridCol
							span={field.columnsSpan ?? {lg: 6}}
							key={field.name}
						>
							{field.inputType === 'composite' && !Component && (
								<Grid pt={'sm'}>
									{field.label && (
										<GridCol py={0}>
											<Input.Label>
												{field.label}
											</Input.Label>
										</GridCol>
									)}
									{field?.children?.map((child) => {
										return (
											<GridCol
												pt={0}
												key={child.name}
												span={child.columnsSpan}
											>
												<JbInputsRenderer
													inputSchema={child}
												></JbInputsRenderer>
											</GridCol>
										);
									})}
								</Grid>
							)}

							{Component && (
								<Component schema={field}></Component>
							)}

							{field.inputType !== 'composite' && !Component && (
								<JbInputsRenderer
									inputSchema={field}
								></JbInputsRenderer>
							)}
						</GridCol>
					);
				})}
			</Grid>
		</Card>
	);
};

export default SubmitJobFormCard;
