import {Box} from '@mantine/core';
import {ReactNode} from 'react';
import {IOrgStructureUnitsTreeProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import classes from './styles/org-structure-units-tree.module.css';
import OrgUnitNode from './org-unit-node';

const OrgStructureUnitsTree = ({units, orgId, onAdd, onEdit, onDelete}: IOrgStructureUnitsTreeProps): ReactNode => {
	const rootUnits = units;

	return (
		<Box component="ul" className={classes.treeContainer}>
			{rootUnits.map((unit, index) => (
				<OrgUnitNode
					key={unit._id}
					orgUnit={unit}
					allOrgUnits={units}
					orgId={orgId}
					isLastChild={index === rootUnits.length - 1}
					isRootNode={true}
					onAddChildUnit={onAdd}
					onEditUnit={onEdit}
					onDeleteUnit={onDelete}
				/>
			))}
		</Box>
	);
};

export default OrgStructureUnitsTree;
