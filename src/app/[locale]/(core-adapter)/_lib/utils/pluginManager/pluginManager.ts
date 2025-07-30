import {Plugin} from '@core-adapter/_lib/model/plugin-manager.type';

/**
 * Resolves plugin dependencies by enabling the necessary plugins based on the provided flags.
 *
 * This function ensures that if a plugin is enabled, all of its dependencies are also enabled,
 * even if they are not directly included in the initial flags. Dependencies are recursively enabled
 * based on the `dependsOn` property of each plugin.
 *
 * @param plugins - A list of plugins to resolve dependencies for. Each plugin should have a `key` and
 *                  optionally a `dependsOn` property, which is an array of plugin keys that the plugin
 *                  depends on.
 * @param flags - An object representing the initial state of plugin flags. Keys are plugin keys,
 *                and values are booleans indicating whether the plugin is enabled or not.
 *
 * @returns A new object with the resolved plugin flags. The returned object contains the same keys
 *          as the input `flags`, but with additional dependencies marked as enabled where necessary.
 *
 * @example
 * const plugins = [
 *   { key: "pluginA", dependsOn: ["pluginB", "pluginC"] },
 *   { key: "pluginB", dependsOn: [] },
 *   { key: "pluginC", dependsOn: [] }
 * ];
 *
 * const flags = { pluginA: true, pluginB: false, pluginC: false };
 *
 * const resolvedFlags = resolveDependencies(plugins, flags);
 * console.log(resolvedFlags);
 * // Output: { pluginA: true, pluginB: true, pluginC: true }
 *
 * In this example, since `pluginA` depends on both `pluginB` and `pluginC`, and `pluginA` is enabled,
 * `pluginB` and `pluginC` will also be enabled in the resolved flags.
 */
export const resolveDependencies = <T>(
	plugins: Plugin<T>[],
	flags: Record<string, boolean>
): Record<string, boolean> => {
	// Create a copy of the flags to avoid mutating the original flags
	const resolvedFlags = {...flags};

	// Set to keep track of visited plugins to avoid circular dependencies
	const visited = new Set<string>();

	// Recursive function to mark dependencies as enabled
	const ensureDependenciesEnabled = (pluginKey: string) => {
		// If the plugin is already visited, avoid infinite recursion
		if (visited.has(pluginKey)) {
			return;
		}

		// Mark the current plugin as visited
		visited.add(pluginKey);

		// If the plugin is not enabled yet, mark it as enabled
		if (!resolvedFlags[pluginKey]) {
			resolvedFlags[pluginKey] = true;
		}

		// Find the plugin by key
		const plugin = plugins.find((p) => p.key === pluginKey);
		if (plugin?.dependsOn) {
			// For each dependency, call ensureDependenciesEnabled recursively
			plugin.dependsOn.forEach(ensureDependenciesEnabled);
		}
	};

	// Iterate over all plugins and ensure their dependencies are enabled
	for (const plugin of plugins) {
		if (resolvedFlags[plugin.key]) {
			ensureDependenciesEnabled(plugin.key);
		}
	}

	return resolvedFlags;
};

/**
 * Applies the enabled plugins (with resolved dependencies) to the base component in the correct order.
 *
 * This function first resolves the plugin dependencies and adjusts the plugin flags accordingly, ensuring
 * that all necessary dependencies are enabled. Then, it applies the active plugins (those that are enabled)
 * to the base component, sorting them by their priority (if provided).
 *
 * Each plugin should provide a higher-order component (HOC) function to wrap the base component.
 *
 * @param baseComponent - The base React component to which plugins will be applied.
 * @param plugins - A list of plugins, each with a `key`, an optional `dependsOn` array (for dependencies),
 *                  a `priority` (for sorting), and a `hoc` function that wraps the component.
 * @param flags - An object representing the initial state of plugin flags. Keys are plugin keys, and
 *                values are booleans indicating whether the plugin is enabled or not.
 *
 * @returns The base component wrapped with the active plugins in the correct order based on priority.
 *
 * @example
 * const plugins = [
 *   { key: "pluginA", priority: 1, hoc: (Component) => (props) => <div className="pluginA"><Component {...props} /></div> },
 *   { key: "pluginB", priority: 2, hoc: (Component) => (props) => <div className="pluginB"><Component {...props} /></div> }
 * ];
 *
 * const flags = { pluginA: true, pluginB: false };
 *
 * const BaseComponent = () => <div>Base Component</div>;
 *
 * const FinalComponent = applyPlugins(BaseComponent, plugins, flags);
 * // FinalComponent is BaseComponent wrapped with pluginA (since pluginB is disabled).
 *
 * @example
 * const flags = { pluginA: true, pluginB: true };
 * const FinalComponent = applyPlugins(BaseComponent, plugins, flags);
 * // FinalComponent is BaseComponent wrapped with both pluginA and pluginB, with pluginA being applied first
 * // because it has a lower priority value.
 */
export const applyPlugins = <T>(
	baseComponent: React.ComponentType<T>,
	plugins: Plugin<T>[],
	flags: Record<string, boolean>
): React.ComponentType<T> => {
	const history: {[key: string]: string} = {};
	// Resolve dependencies and adjust the flags accordingly
	const resolvedFlags = resolveDependencies(plugins, flags);

	// Filter active plugins (those that are enabled) and sort by priority
	const activePlugins = plugins
		.filter(({key}) => resolvedFlags[key])
		.sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

	// Start with the base component
	let FinalComponent = baseComponent;

	// Apply each plugin in the sorted order
	for (const {hoc, description, key} of activePlugins) {
		FinalComponent = hoc(FinalComponent);
		history[key] = description;
	}
	if (process.env.NEXT_PUBLIC_ENABLE_PLUGIN_LOGS === 'true') {
		// eslint-disable-next-line no-console
		console.table(history);
	}

	return FinalComponent;
};
