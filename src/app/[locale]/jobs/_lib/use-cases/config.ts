import {Plugin} from '@core-adapter/_lib/model/plugin-manager.type';
import React from 'react';
import AddJob from '@jobs/_lib/components/submit-job/add-job';
import {WithPluginA} from '@jobs/_lib/use-cases/with-plugin-a/with-plugin-a';
import {WithPluginB} from '@jobs/_lib/use-cases/with-plugin-b/with-plugin-b';
import {WithPluginC} from '@jobs/_lib/use-cases/with-plugin-c/with-plugin-c';
import {WithPluginModifyValidation} from '@jobs/_lib/use-cases/with-plugin-modify-validation/with-plugin-modify-validation';
import {WithPluginHideField} from '@jobs/_lib/use-cases/with-plugin-hide-field/with-plugin-hide-field';
import {WithPluginAddLabel} from '@jobs/_lib/use-cases/with-plugin-add-label/with-plugin-add-label';

//SETUP:: Load feature flags from server
export const featureFlags = {
	pluginA: false, // Will be auto-enabled by pluginB's dependency
	pluginB: true,
	pluginC: false,
	WithPluginModifyValidation: true,
	WithPluginHideField: true,
	WithPluginAddLabel: true
};

export const ADD_JOB_PLUGINS: Plugin<React.ComponentProps<typeof AddJob>>[] = [
	{
		key: 'pluginA',
		hoc: WithPluginA,
		priority: 2,
		dependsOn: ['pluginC'],
		description: 'add plugin A'
	},
	{
		key: 'pluginB',
		hoc: WithPluginB,
		priority: 1,
		dependsOn: ['pluginA'],
		description: 'add plugin B'
	},
	{
		key: 'pluginC',
		hoc: WithPluginC,
		priority: 3,
		dependsOn: ['pluginB'],
		description: 'add plugin C'
	},
	{
		key: 'WithPluginModifyValidation',
		hoc: WithPluginModifyValidation,
		priority: 4,
		description: 'WithPluginModifyValidation'
	},
	{
		key: 'WithPluginHideField',
		hoc: WithPluginHideField,
		priority: 4,
		description: 'WithPluginHideField'
	},
	{
		key: 'WithPluginAddLabel',
		hoc: WithPluginAddLabel,
		priority: 4,
		description: 'WithPluginAddLabel'
	}
];
