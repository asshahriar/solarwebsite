const navLinks = ["About", "Services", "Testimonials", "Contact"];

export default function Navbar() {
	return (
		<header className="mb-6">
			<nav className="grid grid-cols-1 gap-3 md:grid-cols-[auto_1fr_auto] md:items-center">
				<div className="text-2xl font-semibold tracking-tight text-slate-900">
					Solartis.
				</div>

				<ul className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:rounded-full md:justify-self-center">
					{navLinks.map((link) => (
						<li key={link}>
							<button
								type="button"
								className="w-full rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-slate-900 sm:w-auto sm:rounded-full"
							>
								{link}
							</button>
						</li>
					))}
				</ul>

				<div className="justify-self-end rounded-full bg-slate-100 p-1.5">
					<button
						type="button"
						className="whitespace-nowrap rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
					>
						Book now
					</button>
				</div>
			</nav>
		</header>
	);
}
