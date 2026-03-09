export function formartDate(date) {
	const fecha = new Date(date);

	const opcions = {
		day: '2-digit',
		month: 'short',
		year: 'numeric'
	};

	let fechaFormateada = fecha.toLocaleDateString('es-ES', opcions);
	const parts = fechaFormateada.split(' ');
	return `${parts[0]} ${parts[1]}, ${parts[2]}`;
}

export function formartTime(date) {
	const fecha = new Date(date);
	const minutos = fecha.getMinutes();
	const etiqueta = minutos === 1 ? 'minuto' : 'minutos';
	return `${minutos} ${etiqueta}`;
}
