import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import LogoCloud from "@/components/logocloud";
import About from "@/components/about";
import Services from "@/components/services";
import WhyChoseeUs from "@/components/whychoseeus";
import Testimonials from "@/components/testimonials";
import TrustSection from "@/components/trustsection";
import Review from "@/components/review";
import Contact from "@/components/contact";
import Cta from "@/components/cta";

export default function Home() {
	return (
		<div className="bg-slate-50 text-slate-900">
			<main className="mx-auto max-w-[1440px] px-4 pb-0 pt-6 sm:px-6 lg:px-8">
				<Navbar />
				<Hero />
				<LogoCloud />
				<About />
				<Services />
			</main>
			<WhyChoseeUs />
			<main className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
				<Testimonials />
			</main>
			<TrustSection />

			<main className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
				<Review />
				<Contact />
				<Cta />
			</main>
		</div>
	);
}
