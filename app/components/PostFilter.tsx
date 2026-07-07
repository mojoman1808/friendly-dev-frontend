type PostFilterProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

const PostFilter = ({ searchQuery, onSearchChange }: PostFilterProps) => {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search Posts..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="focus: w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-white ring-blue-500 focus:ring-2 focus:outline-none"
      />
    </div>
  );
};

export default PostFilter;
