import {useLocalStorage} from '@mantine/hooks';
import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {IUseDashboardLayout} from '@dashboard/_lib/models/dashboard.interface';
import {DEFAULT_DASHBOARD_LAYOUT} from '@dashboard/_lib/constants/dashboard-layout.constants';
import {useState} from 'react';
import {arrayMove} from '@dnd-kit/sortable';

export const useDashboardLayout = (): IUseDashboardLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useLocalStorage<IDashboardLayout>({
		key: 'dashboard-layout-v5',
		defaultValue: DEFAULT_DASHBOARD_LAYOUT
	});

	const toggleEditMode = () => setIsEditMode((previous) => !previous);

	const reorderSections = (activeId: string, overId: string) => {
		setLayout((currentLayout) => {
			const oldIndex = currentLayout.sections.findIndex((section) => section.id === activeId);
			const newIndex = currentLayout.sections.findIndex((section) => section.id === overId);

			return {
				...currentLayout,
				sections: arrayMove(currentLayout.sections, oldIndex, newIndex)
			};
		});
	};

	const reorderComponents = (sectionId: string, activeId: string, overId: string) => {
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) => {
				if (section.id === sectionId) {
					const oldIndex = section.components.findIndex((component) => component.id === activeId);
					const newIndex = section.components.findIndex((component) => component.id === overId);

					return {
						...section,
						components: arrayMove(section.components, oldIndex, newIndex)
					};
				}

				return section;
			})
		}));
	};

	const toggleSectionVisibility = (sectionId: string) => {
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) =>
				section.id === sectionId ? {...section, isHidden: !section.isHidden} : section
			)
		}));
	};

	const toggleComponentVisibility = (sectionId: string, componentId: string) => {
		setLayout((currentLayout) => ({
			...currentLayout,
			sections: currentLayout.sections.map((section) => {
				if (section.id === sectionId) {
					return {
						...section,
						components: section.components.map((component) =>
							component.id === componentId ? {...component, isHidden: !component.isHidden} : component
						)
					};
				}

				return section;
			})
		}));
	};

	const resetLayout = () => setLayout(DEFAULT_DASHBOARD_LAYOUT);

	return {
		layout,
		isEditMode,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility,
		resetLayout
	};
};
