import {IDashboardComponent, IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {arrayMove} from '@dnd-kit/sortable';

export const hasAccessibleSectionComponent = ({
	components,
	hasPermission
}: {
	components: IDashboardComponent[];
	hasPermission: (args: {requiredPermissions: string[]}) => boolean;
}): boolean => {
	return !components.some(
		({required_permissions}) => !required_permissions || hasPermission({requiredPermissions: required_permissions})
	);
};

export const getDashboardSectionStretching = ({
	components,
	isEditMode,
	hasPermission
}: {
	components: IDashboardComponent[];
	isEditMode: boolean;
	hasPermission: (args: {requiredPermissions: string[]}) => boolean;
}): number | null => {
	const componentsLength = components.length;
	const visibleCount = isEditMode
		? componentsLength
		: components.filter((component) => {
				const isAccessible =
					!component.required_permissions ||
					hasPermission({requiredPermissions: component.required_permissions});

				return !component.is_hidden && isAccessible;
			}).length;

	return componentsLength <= 3 && visibleCount < componentsLength && visibleCount > 0
		? Math.floor(12 / visibleCount)
		: null;
};

export const reorderDashboardSections = ({
	layout,
	activeId,
	overId
}: {
	layout: IDashboardLayout;
	activeId: string;
	overId: string;
}): IDashboardLayout => {
	const oldIndex = layout.sections.findIndex((section) => section.key === activeId);
	const newIndex = layout.sections.findIndex((section) => section.key === overId);

	return {
		...layout,
		sections: arrayMove(layout.sections, oldIndex, newIndex)
	};
};

export const reorderDashboardComponents = ({
	layout,
	sectionId,
	activeId,
	overId
}: {
	layout: IDashboardLayout;
	sectionId: string;
	activeId: string;
	overId: string;
}): IDashboardLayout => {
	return {
		...layout,
		sections: layout.sections.map((section) => {
			const {key, components} = section;
			if (key === sectionId) {
				const oldIndex = components.findIndex((component) => component.key === activeId);
				const newIndex = components.findIndex((component) => component.key === overId);

				return {
					...section,
					components: arrayMove(components, oldIndex, newIndex)
				};
			}

			return section;
		})
	};
};

export const toggleDashboardSectionVisibility = ({
	layout,
	sectionId
}: {
	layout: IDashboardLayout;
	sectionId: string;
}): IDashboardLayout => {
	return {
		...layout,
		sections: layout.sections.map((section) =>
			section.key === sectionId ? {...section, is_hidden: !section.is_hidden} : section
		)
	};
};

export const toggleDashboardComponentVisibility = ({
	layout,
	sectionId,
	componentId
}: {
	layout: IDashboardLayout;
	sectionId: string;
	componentId: string;
}): IDashboardLayout => {
	return {
		...layout,
		sections: layout.sections.map((section) => {
			const {key, components} = section;
			if (key === sectionId) {
				return {
					...section,
					components: components.map((component) =>
						component.key === componentId ? {...component, is_hidden: !component.is_hidden} : component
					)
				};
			}

			return section;
		})
	};
};

export const reorderDashboardStats = ({
	layout,
	activeId,
	overId
}: {
	layout: IDashboardLayout;
	activeId: string;
	overId: string;
}): IDashboardLayout => {
	const oldIndex = layout.job_detail_stats.findIndex((stat) => stat.key === activeId);
	const newIndex = layout.job_detail_stats.findIndex((stat) => stat.key === overId);

	return {
		...layout,
		job_detail_stats: arrayMove(layout.job_detail_stats, oldIndex, newIndex)
	};
};

export const toggleDashboardStatVisibility = ({
	layout,
	statKey
}: {
	layout: IDashboardLayout;
	statKey: string;
}): IDashboardLayout => {
	return {
		...layout,
		job_detail_stats: layout.job_detail_stats.map((stat) =>
			stat.key === statKey ? {...stat, isHidden: !stat.isHidden} : stat
		)
	};
};
