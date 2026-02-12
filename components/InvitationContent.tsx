export function InvitationContent() {
    return (
        <section className="relative z-10 w-full bg-gradient-to-b from-transparent to-black/90 pt-32 pb-20">
            <div className="max-w-3xl mx-auto px-6 text-center space-y-24">

                {/* Intro */}
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-5xl font-serif text-ivory">The Wedding</h2>
                    <p className="text-lg text-ivory/80 font-sans font-light leading-relaxed">
                        We invite you to share in our joy as we begin this new chapter of our lives together.
                        Your presence is our greatest gift.
                    </p>
                </div>

                {/* Events */}
                <div className="space-y-16">
                    <EventCard
                        title="Mehendi"
                        date="Friday, December 12th"
                        time="4:00 PM"
                        location="The Grand Ballroom"
                    />
                    <EventCard
                        title="Nikkah"
                        date="Saturday, December 13th"
                        time="11:00 AM"
                        location="Royal Heritage Garden"
                    />
                    <EventCard
                        title="Walima"
                        date="Sunday, December 14th"
                        time="7:00 PM"
                        location="Crystal Banquet Hall"
                    />
                </div>

                {/* Venue */}
                <div className="space-y-6 pt-12">
                    <h3 className="text-2xl font-serif text-gold">The Venue</h3>
                    <p className="text-ivory/90 font-sans">
                        Royal Heritage Hotel & Convention Center<br />
                        123 Wedding Avenue, Celebration City
                    </p>
                    <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border-b border-gold text-gold hover:text-ivory transition-colors text-sm tracking-wider uppercase pb-1"
                    >
                        Open in Maps
                    </a>
                </div>

                {/* Dress Code */}
                <div className="space-y-4">
                    <h3 className="text-xl font-serif text-gold">Dress Code</h3>
                    <p className="text-ivory/80 font-sans font-light">
                        Traditional Indian or Formal Western
                    </p>
                </div>

                {/* Footer */}
                <div className="pt-20 pb-10 border-t border-white/10">
                    <div className="text-4xl font-serif text-white/20 mb-4">L & M</div>
                    <p className="text-xs text-white/40 uppercase tracking-widest">
                        Made with love
                    </p>
                </div>
            </div>
        </section>
    );
}

function EventCard({ title, date, time, location }: { title: string, date: string, time: string, location: string }) {
    return (
        <div className="space-y-2 p-8 border border-white/5 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors duration-500">
            <h3 className="text-2xl font-serif text-gold mb-4">{title}</h3>
            <div className="space-y-1 text-ivory/90 font-sans font-light">
                <p className="text-lg">{date}</p>
                <p>{time}</p>
                <p className="text-sm opacity-75 mt-2">{location}</p>
            </div>
        </div>
    );
}
