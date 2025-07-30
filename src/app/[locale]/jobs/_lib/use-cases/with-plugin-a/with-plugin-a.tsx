//SETUP:: example for plugin you can delete safely after looking

export const WithPluginA = <P extends object>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid red'}}>
			<h3>Plugin A</h3>
			<Component {...props}></Component>
		</div>
	);

	WrappedComponent.displayName = `WithPluginAddLabel(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
