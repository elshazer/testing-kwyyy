interface I_ToggleContentOptions {
	iconOpen?: HTMLElement | null;
	iconClose?: HTMLElement | null;
	maxHeight?: boolean; 
	fullScreen?: boolean;
	heightFixed?: string;
	lockScrollOnOpen?: boolean;
	openCustomClass?: {
		toggleWrap?: string;
		toggleBtn?: string;
	},
	onOpen?: () => void;
	onClose?: () => void;
}

export class ToggleContent {
	public static instances: ToggleContent[] = [];

	private toggleWrap: HTMLElement | null;
	private toggleBtn: HTMLElement | null;
	private options?: I_ToggleContentOptions;
	private canToggle: boolean;

	constructor(toggleWrapSelector: string, toggleBtnSelector: string, options?: I_ToggleContentOptions) {
		this.toggleWrap = document.querySelector(toggleWrapSelector);
		this.toggleBtn = document.querySelector(toggleBtnSelector);
		this.options = {
			maxHeight: false,
			fullScreen: false,
			heightFixed: '0px',
			lockScrollOnOpen: false,
			...options,
		};
		this.canToggle = true;

		ToggleContent.instances.push(this);

		if (!this.toggleWrap || !this.toggleBtn) {
			this.canToggle = false;
			return;
		}
	}

	private static closeOthersInstances(currentInstance: ToggleContent) {
		ToggleContent.instances.forEach((instance) => {
			if (instance !== currentInstance && instance.toggleWrap?.classList.contains('active')) {
				instance.close();
			}
		});
	}

	private getCalcHeight() {

		const heightContainer = `${this.toggleWrap?.scrollHeight}px`;

		if (this?.options?.fullScreen) {
			const heightFixed = this?.options?.heightFixed;
			return heightFixed ? `calc(100vh - ${heightFixed})` : '100vh';
		}

		return heightContainer;
	}

	public open() {
		if (this.canToggle) {
			ToggleContent.closeOthersInstances(this);

			this.handleIconVisibility(true);

			this.toggleWrap?.classList.add('active');

			if (this.options?.openCustomClass?.toggleBtn) {
				this.toggleBtn?.classList.add(...this.options.openCustomClass.toggleBtn.split(" "));
			}
			
			this.toggleWrap?.setAttribute('aria-expanded', 'true');
			this.toggleWrap?.classList.remove('hidden');

			if(this.options?.maxHeight){
				this.toggleWrap!.style.maxHeight = '100%';
			}


			if (this?.options?.fullScreen) {
				this.toggleWrap!.style.height = this.getCalcHeight();
			}

			if (this?.options?.lockScrollOnOpen) {
				document.body.style.overflow = 'hidden';
			}

			if(this.options?.onOpen){
				this.options?.onOpen();
			}
		}
	}

	public close() {
		if (this.canToggle) {
			this.handleIconVisibility(false);
			this.toggleWrap?.classList.remove('active');

			if (this.options?.openCustomClass?.toggleBtn) {
				this.toggleBtn?.classList.remove(...this.options.openCustomClass.toggleBtn.split(" "));
			}

			this.toggleWrap?.setAttribute('aria-expanded', 'false');

			if(this.options?.maxHeight){
				this.toggleWrap!.style.maxHeight = `0px`;
			}

			this.toggleWrap?.classList.add('hidden');

			document.body.style.overflow = 'unset';

			if(this.options?.onClose){
				this.options?.onClose();
			}
		}
	}

	private handleIconVisibility(isOpen: boolean) {
		if (this.options && this.options.iconOpen && this.options.iconClose) {
			const [showIcon, hideIcon] = isOpen
				? [this.options.iconClose, this.options.iconOpen]
				: [this.options.iconOpen, this.options.iconClose];

			hideIcon.classList.replace('opacity-100', 'opacity-0');
			showIcon.classList.replace('opacity-0', 'opacity-100');
		}
	}

	public init() {
		if (this.canToggle) {
			this.toggleBtn?.addEventListener('click', () => {
				if (!this.toggleWrap?.classList.contains('active')) {
					this.open();
				} else {
					this.close();
				}
			});

      return;
		}

    if (!this.toggleWrap) {
			throw new Error("Uncaught ReferenceError: toggleBtn is not defined");
		}

    if (!this.toggleWrap) {
			throw new Error('Uncaught ReferenceError: toggleWrap is not defined');
		}

	}
}
