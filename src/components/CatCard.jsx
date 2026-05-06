
const StatBar = ({ label, value }) => {
  return (
    <div className="mb-2">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{value}/5</span>
      </div>
      <div className="w-full bg-gray-200 h-2 rounded-full">
        <div
          className="bg-pink-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
    </div>
  );
};

const CatCard = ({ cat }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-xl w-full">
      
      {/* Image */}
      <img
        src={cat?.data?.image}
        alt={cat?.data?.name}
        className="w-full h-80 object-cover"
      />

      <div className="p-5">
        
        {/* Title */}
        <h2 className="text-2xl font-bold">
          {cat?.data?.name}
        </h2>
        <p className="text-gray-500 text-sm">
          📍 {cat?.data?.origin}
        </p>

        {/* Temperament */}
        <div className="flex flex-wrap gap-2 mt-3">
          {cat?.data?.temperament.split(", ").map((tag, i) => (
            <span
              key={i}
              className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
          {cat?.data?.description}
        </p>

        {/* Stats */}
        <div className="mt-5">
          <StatBar label="Affection" value={cat?.data?.affection_level} />
          <StatBar label="Energy" value={cat?.data?.energy_level} />
          <StatBar label="Intelligence" value={cat?.data?.intelligence} />
          <StatBar label="Grooming" value={cat?.data?.grooming} />
          <StatBar label="Friendliness" value={cat?.data?.stranger_friendly} />
        </div>

        {/* Extra Info */}
        <div className="flex justify-between text-sm mt-4 text-gray-500">
          <span>🧬 Life: {cat?.data?.life_span} yrs</span>
          <span>⚖️ {cat?.data?.weight.metric} kg</span>
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-4">
          <a
            href={cat?.data?.wikipedia_url}
            target="_blank"
            className="text-blue-500 text-sm underline"
          >
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
};

export default CatCard;