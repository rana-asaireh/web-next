export const redirectToAngularPage = ({link}: {link: string}): void => {
	window.location.href = process.env.NEXT_PUBLIC_FRONTEND_ENV + link;
};
