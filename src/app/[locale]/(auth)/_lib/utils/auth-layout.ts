export const canShowLoginAndRegisterButtons = ({
	pathname
}: {
	pathname: string;
}): boolean => {
	// todo:// if there is an complete register page, add it here
	return !pathname?.includes('register-completed');
};
