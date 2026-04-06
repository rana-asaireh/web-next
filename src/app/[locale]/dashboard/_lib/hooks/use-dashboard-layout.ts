import {useLocalStorage} from '@mantine/hooks';
import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {IUseDashboardLayout} from '@dashboard/_lib/models/dashboard.interface';
import {DEFAULT_DASHBOARD_LAYOUT} from '@dashboard/_lib/constants/dashboard-layout';
import {useState} from 'react';
import {arrayMove} from '@dnd-kit/sortable';

export const useDashboardLayout = (): IUseDashboardLayout => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [layout, setLayout] = useLocalStorage<IDashboardLayout>({
		key: 'dashboard-layout',
		defaultValue: DEFAULT_DASHBOARD_LAYOUT
	});

	const toggleEditMode = () => setIsEditMode((prev) => !prev);

	const reorderSections = (activeId: string, overId: string) => {
		setLayout((prev) => {
			const oldIndex = prev.sections.findIndex((section) => section.id === activeId);
			const newIndex = prev.sections.findIndex((section) => section.id === overId);

			return {
				...prev,
				sections: arrayMove(prev.sections, oldIndex, newIndex)
			};
		});
	};

	const reorderComponents = (sectionId: string, activeId: string, overId: string) => {
		setLayout((prev) => {
			return {
				...prev,
				sections: prev.sections.map((section) => {
					if (section.id === sectionId) {
						const oldIndex = section.components.findIndex((comp) => comp.id === activeId);
						const newIndex = section.components.findIndex((comp) => comp.id === overId);

						return {
							...section,
							components: arrayMove(section.components, oldIndex, newIndex)
						};
					}

					return section;
				})
			};
		});
	};

	const toggleSectionVisibility = (sectionId: string) => {
		setLayout((prev) => ({
			...prev,
			sections: prev.sections.map((section) =>
				section.id === sectionId ? {...section, isHidden: !section.isHidden} : section
			)
		}));
	};

	const toggleComponentVisibility = (sectionId: string, componentId: string) => {
		setLayout((prev) => ({
			...prev,
			sections: prev.sections.map((section) => {
				if (section.id === sectionId) {
					return {
						...section,
						components: section.components.map((comp) =>
							comp.id === componentId ? {...comp, isHidden: !comp.isHidden} : comp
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
