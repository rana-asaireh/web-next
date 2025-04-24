import {Divider, Grid, GridCol, Skeleton} from '@mantine/core';

const SkeletonField = () => (
	<GridCol span={{sm: 6, lg: 4}}>
		<Skeleton height={15} width="60%" radius="sm" />
		<Skeleton height={40} radius="sm" mt="xs" />
	</GridCol>
);

const SkeletonGrid = ({count}: {count: number}) => (
	<Grid px="lg" gutter="md">
		{[...Array(count)].map((_, index) => (
			<SkeletonField key={index} />
		))}
	</Grid>
);

const EditJobTemplatesLoading = (): React.ReactNode => {
	return (
		<>
			<SkeletonGrid count={7} />
			<Divider my="md" />
			<SkeletonGrid count={9} />
		</>
	);
};

export default EditJobTemplatesLoading;
