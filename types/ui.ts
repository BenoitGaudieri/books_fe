export interface ToastMessage {
	id: string;
	type: "success" | "error" | "warning" | "info";
	title: string;
	description?: string;
	duration?: number;
}

export interface ModalState {
	isOpen: boolean;
	title?: string;
	content?: React.ReactNode;
	onClose?: () => void;
	onConfirm?: () => void;
	size?: "sm" | "md" | "lg" | "xl";
}
