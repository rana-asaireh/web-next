//SETUP:: example for plugin you can delete safely after looking

export const WithPluginB = <P extends object>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid green'}}>
			<h3>Plugin B</h3>
			<Component {...props} />
		</div>
	);

	WrappedComponent.displayName = `WithPluginB(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
