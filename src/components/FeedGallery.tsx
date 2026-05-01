import { Heart, MessageCircle } from 'lucide-react';

const mockFeed = [
  { id: 1, user: '@sbuddies_fan', likes: 124, comments: 12 },
  { id: 2, user: '@daily_setup', likes: 89, comments: 5 },
  { id: 3, user: '@desk_tour', likes: 256, comments: 24 },
  { id: 4, user: '@mech_key', likes: 142, comments: 8 },
  { id: 5, user: '@my_room', likes: 312, comments: 45 },
  { id: 6, user: '@sbuddies_official', likes: 892, comments: 120 },
];

export default function FeedGallery() {
  return (
    <section className="py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <span className="sb-category mb-2 block">Community</span>
          <h2 className="text-3xl font-bold tracking-widest text-sb-secondary uppercase">User Tags</h2>
        </div>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-sb-main transition-colors pb-1">View All &rarr;</a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
        {mockFeed.map((item) => (
          <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer">
            {/* Placeholder for actual image */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 group-hover:scale-105 transition-transform duration-500">
              <span className="font-medium text-sm">Image {item.id}</span>
            </div>
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-4">
              <div className="flex gap-6 mb-4">
                <div className="flex items-center gap-2 font-bold">
                  <Heart fill="currentColor" size={24} /> {item.likes}
                </div>
                <div className="flex items-center gap-2 font-bold">
                  <MessageCircle fill="currentColor" size={24} /> {item.comments}
                </div>
              </div>
              <p className="text-sm font-medium opacity-80">{item.user}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
