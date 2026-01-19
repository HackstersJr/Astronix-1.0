import Link from 'next/link';
import { Button, Card, CardContent, Badge } from '@/components/ui';
import { getFeaturedEvents } from '@/data/mock/events';
import { formatCurrency, formatTeamSize, formatTime } from '@/lib/utils';

export default function HomePage() {
  const featuredEvents = getFeaturedEvents();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          {/* Date Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0B12] border border-[#1A1B25] rounded-full mb-8">
            <span className="text-sm text-[#A0A0B0]">March 15-17, 2024</span>
            <span className="text-[#606070]">•</span>
            <span className="text-sm text-[#A0A0B0]">Main Campus</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            Welcome to{' '}
            <span className="text-gradient">Astronix</span>
            <span className="ml-3">🚀</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-[#A0A0B0] max-w-2xl mx-auto mb-10">
            Three days of innovation, culture, and competition.
            Join us for the ultimate multi-event fest experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Events
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Register Now
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {[
              { value: '50+', label: 'Events' },
              { value: '5000+', label: 'Participants' },
              { value: '₹5L+', label: 'Prize Pool' },
              { value: '3', label: 'Days' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-[#00D9FF]">{stat.value}</div>
                <div className="text-sm text-[#606070]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#050509]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Featured Events</h2>
              <p className="text-[#A0A0B0] mt-1">Don&apos;t miss out on these popular events</p>
            </div>
            <Link href="/events">
              <Button variant="ghost">View All →</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredEvents.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <Card className="h-full cursor-pointer group">
                  <CardContent className="p-0">
                    {/* Category Badge */}
                    <div className="p-4 pb-0">
                      <Badge variant="category" category={event.category}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </Badge>
                    </div>

                    {/* Event Info */}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-white group-hover:text-[#00D9FF] transition-colors">
                        {event.name}
                      </h3>
                      <p className="text-sm text-[#606070] mt-2 line-clamp-2">
                        {event.description}
                      </p>

                      {/* Meta */}
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-[#A0A0B0]">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Day {event.day} • {formatTime(event.startTime)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#A0A0B0]">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {event.venue}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#1A1B25]">
                        <span className="text-[#00D9FF] font-medium">
                          {formatCurrency(event.fee)}
                        </span>
                        <span className="text-xs text-[#606070]">
                          {formatTeamSize(event.teamSize.min, event.teamSize.max)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Event Categories</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Technical', icon: '💻', count: 8, color: 'blue' },
              { name: 'Cultural', icon: '🎭', count: 6, color: 'purple' },
              { name: 'Sports', icon: '⚽', count: 5, color: 'green' },
              { name: 'Gaming', icon: '🎮', count: 4, color: 'red' },
              { name: 'Workshop', icon: '🔧', count: 3, color: 'yellow' }
            ].map((category) => (
              <Link
                key={category.name}
                href={`/events?category=${category.name.toLowerCase()}`}
              >
                <Card className="text-center p-6 cursor-pointer">
                  <CardContent className="p-0">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="font-semibold text-white">{category.name}</h3>
                    <p className="text-sm text-[#606070] mt-1">{category.count} events</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#050509]/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Join the Fun?
          </h2>
          <p className="text-[#A0A0B0] mb-8">
            Register now and secure your spot in the most anticipated fest of the year.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg">
                Register Now
              </Button>
            </Link>
            <Link href="/events">
              <Button variant="secondary" size="lg">
                Browse Events
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
