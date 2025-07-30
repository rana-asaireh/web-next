import React, {ReactNode} from 'react';
import {Card, Grid, GridCol, Title, Text, Input} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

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
												<KbInputsRenderer
													inputSchema={child}
												></KbInputsRenderer>
											</GridCol>
										);
									})}
								</Grid>
							)}

							{Component &&
								(field?.inputType != INPUT_TYPE?.TEXT_EDITOR ? (
									<>
										<Component schema={field}></Component>
									</>
								) : (
									<KbInputsRenderer
										inputSchema={{
											...field,
											component: Component
										}}
									></KbInputsRenderer>
								))}

							{field.inputType !== 'composite' && !Component && (
								<>
									<KbInputsRenderer
										inputSchema={field}
									></KbInputsRenderer>
								</>
							)}
						</GridCol>
					);
				})}
			</Grid>
		</Card>
	);
};

export default SubmitJobFormCard;
