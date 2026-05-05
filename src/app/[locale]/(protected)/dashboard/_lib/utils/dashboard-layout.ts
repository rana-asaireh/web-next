import React from 'react';
import {IDashboardComponent, IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {arrayMove} from '@dnd-kit/sortable';

export const getDashboardComponentVisibility = ({
	component,
	isEditMode,
	hasPermission
}: {
	component: IDashboardComponent;
	isEditMode: boolean;
	hasPermission: (args: {requiredPermissions: string[]}) => boolean;
}): {isAccessible: boolean; isVisible: boolean} => {
	const isAccessible =
		!component.required_permissions || hasPermission({requiredPermissions: component.required_permissions});
	const isVisible = isEditMode || (!component.is_hidden && isAccessible);

	return {isAccessible, isVisible};
};

export const cloneWithSubComponents = ({
	componentMap,
	componentKey,
	subComponents
}: {
	componentMap: Record<string, React.ReactNode>;
	componentKey: string;
	subComponents?: IDashboardComponent[];
}): React.ReactNode => {
	const node = componentMap[componentKey];

	if (!React.isValidElement(node) || !subComponents?.length) return node;

	return React.cloneElement(node as React.ReactElement<{components?: IDashboardComponent[]}>, {
		components: subComponents
	});
};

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
		: components.filter(({required_permissions, is_hidden}) => {
				const isAccessible =
					!required_permissions || hasPermission({requiredPermissions: required_permissions});

				return !is_hidden && isAccessible;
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
	const {sections} = layout ?? {};
	const oldIndex = sections.findIndex(({key}) => key === activeId);
	const newIndex = sections.findIndex(({key}) => key === overId);

	return {
		...layout,
		sections: arrayMove(sections, oldIndex, newIndex)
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
				const oldIndex = components.findIndex(({key}) => key === activeId);
				const newIndex = components.findIndex(({key}) => key === overId);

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

const reorderRecursiveComponents = ({
	components,
	activeId,
	overId
}: {
	components: IDashboardComponent[];
	activeId: string;
	overId: string;
}): IDashboardComponent[] => {
	return components.map((component) => {
		if (component.components) {
			const oldIndex = component.components.findIndex((subComponent) => subComponent.key === activeId);
			if (oldIndex !== -1) {
				const newIndex = component.components.findIndex((subComponent) => subComponent.key === overId);

				return {
					...component,
					components: arrayMove(component.components, oldIndex, newIndex)
				};
			}

			return {
				...component,
				components: reorderRecursiveComponents({
					components: component.components,
					activeId,
					overId
				})
			};
		}

		return component;
	});
};

const toggleRecursiveComponentVisibility = ({
	components,
	targetKey
}: {
	components: IDashboardComponent[];
	targetKey: string;
}): IDashboardComponent[] => {
	return components.map((component) => {
		if (component.components) {
			const subIndex = component.components.findIndex((subComponent) => subComponent.key === targetKey);
			if (subIndex !== -1) {
				return {
					...component,
					components: component.components.map((subComponent) =>
						subComponent.key === targetKey
							? {...subComponent, is_hidden: !subComponent.is_hidden}
							: subComponent
					)
				};
			}

			return {
				...component,
				components: toggleRecursiveComponentVisibility({
					components: component.components,
					targetKey
				})
			};
		}

		return component;
	});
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
	const newJobDetailStats = [...layout.job_detail_stats];
	const oldIndex = newJobDetailStats.findIndex((stat) => stat.key === activeId);

	if (oldIndex !== -1) {
		const newIndex = newJobDetailStats.findIndex((stat) => stat.key === overId);
		if (newIndex !== -1) {
			const movedStats = arrayMove(newJobDetailStats, oldIndex, newIndex);

			return {
				...layout,
				job_detail_stats: movedStats,
				sections: layout.sections.map((section) => ({
					...section,
					components: reorderRecursiveComponents({
						components: section.components,
						activeId,
						overId
					})
				}))
			};
		}
	}

	return {
		...layout,
		sections: layout.sections.map((section) => ({
			...section,
			components: reorderRecursiveComponents({
				components: section.components,
				activeId,
				overId
			})
		}))
	};
};

export const toggleDashboardStatVisibility = ({
	layout,
	statKey
}: {
	layout: IDashboardLayout;
	statKey: string;
}): IDashboardLayout => {
	const updatedLayout = {
		...layout,
		job_detail_stats: layout.job_detail_stats.map((stat) =>
			stat.key === statKey ? {...stat, is_hidden: !stat.is_hidden} : stat
		),
		sections: layout.sections.map((section) => ({
			...section,
			components: toggleRecursiveComponentVisibility({
				components: section.components,
				targetKey: statKey
			})
		}))
	};

	return updatedLayout;
};
