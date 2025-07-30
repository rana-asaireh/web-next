//SETUP:: example for plugin you can delete safely after looking

export const WithPluginAddLabel = <P,>(
	Component: React.ComponentType<P>
): React.FC<P> => {
	const WrappedComponent = (props: P) => (
		<div style={{border: '2px solid blue'}}>
			<h3>addLabel plugin</h3>
			<Component {...props}>
				<p>test</p>
			</Component>
		</div>
	);

	WrappedComponent.displayName = `WithPluginAddLabel(${Component.displayName || Component.name || 'Component'})`;

	return WrappedComponent;
};
