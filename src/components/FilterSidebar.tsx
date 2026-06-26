// // import React from 'react';

// // interface FilterSidebarProps {
// //   selectedCategories: string[];
// //   setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
// //   selectedPriceRange: string[];
// //   setSelectedPriceRange: React.Dispatch<React.SetStateAction<string[]>>;
// //   selectedColor: string | null;
// //   setSelectedColor: (color: string | null) => void;
// // }

// // const FilterSidebar: React.FC<FilterSidebarProps> = ({
// //   selectedCategories,
// //   setSelectedCategories,
// //   selectedPriceRange,
// //   setSelectedPriceRange,
// //   selectedColor,
// //   setSelectedColor
// // }) => {
// //   const colors = ["#D4A017", "#F5F5F0", "#E91E63", "#E6C89A", "#E8DCC8" ,"#F4B6C2" ,"#800000"];

// //   const handleCategoryToggle = (category: string) => {
// //     setSelectedCategories(prev =>
// //       prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
// //     );
// //   };
// //   const handlePriceToggle = (range: string) => {
// //     setSelectedPriceRange(prev =>
// //       prev.includes(range) ? prev.filter(c => c !== range) : [...prev, range]
// //     );
// //   }

// //   return (
// //     <div className="sticky top-28">
// //       {/* Category Section */}
// //       <div className="mb-10">
// //         <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Category</h3>
// //         <div className="space-y-3">
// //           {["Casual Summer Dress", "Maxi Dress", "Floral Dress", "Turtleneck Top"].map(cat => (
// //             <label key={cat} className="flex items-center gap-3 cursor-pointer group">
// //               <input
// //                 type="checkbox"
// //                 checked={selectedCategories.includes(cat)}
// //                 onChange={() => handleCategoryToggle(cat)}
// //                 className="w-4 h-4 border-stone-300 rounded-none accent-stone-800"
// //               />
// //               <span className="text-[11px] uppercase tracking-widest text-stone-500 group-hover:text-stone-900 transition-colors">
// //                 {cat}
// //               </span>
// //             </label>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Price Range Section */}
// //       <div className="mb-10">
// //         <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Price Range</h3>
// //         <div className="space-y-3">
// //           {["₹0 - ₹199", "₹199 - ₹399", "₹399 - ₹799", "₹799 - ₹999", "> ₹999"].map(range => (
// //             <label key={range} className="flex items-center gap-3 cursor-pointer group">
// //               <input
// //                 type="checkbox"
// //                 name="price"
// //                 checked={selectedPriceRange.includes(range)}
// //                 onChange={() => handlePriceToggle(range)}
// //                 className="w-4 h-4 accent-stone-800"
// //               />
// //               <span className="text-[11px] uppercase tracking-widest text-stone-500 group-hover:text-stone-900">
// //                 {range}
// //               </span>
// //             </label>
// //           ))}
// //         </div>
// //       </div>


// //     </div>
// //   );
// // };

// // export default FilterSidebar;


// import React from 'react';
// import { SlidersHorizontal } from 'lucide-react';

// interface FilterSidebarProps {
//   selectedCategories: string[];
//   setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
//   selectedPriceRange: string[];
//   setSelectedPriceRange: React.Dispatch<React.SetStateAction<string[]>>;
//   selectedColor: string | null;
//   setSelectedColor: (color: string | null) => void;
// }

// const FilterSidebar: React.FC<FilterSidebarProps> = ({
//   selectedCategories,
//   setSelectedCategories,
//   selectedPriceRange,
//   setSelectedPriceRange,
//   selectedColor,
//   setSelectedColor
// }) => {

//   const colors = [
//     "#D4A017",
//     "#F5F5F0",
//     "#E91E63",
//     "#E6C89A",
//     "#E8DCC8",
//     "#F4B6C2",
//     "#800000"
//   ];

//   const handleCategoryToggle = (category: string) => {
//     setSelectedCategories(prev =>
//       prev.includes(category)
//         ? prev.filter(c => c !== category)
//         : [...prev, category]
//     );
//   };

//   const handlePriceToggle = (range: string) => {
//     setSelectedPriceRange(prev =>
//       prev.includes(range)
//         ? prev.filter(c => c !== range)
//         : [...prev, range]
//     );
//   };

//   return (
//     <div className="sticky top-28 bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">

//       Header
//       <div className="flex items-center gap-3 mb-8">
//         <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
//           <SlidersHorizontal size={18} className="text-stone-700" />
//         </div>

//         <div>
//           <h2 className="text-lg font-semibold text-stone-800">
//             Filters
//           </h2>

//           <p className="text-xs text-stone-500">
//             Refine your products
//           </p>
//         </div>
//       </div>

//       {/* Category */}
//       <div className="mb-10">
//         <h3 className="text-sm font-semibold text-stone-800 mb-5">
//           Categories
//         </h3>

//         <div className="space-y-3">

//           {[
//             "Casual Summer Dress",
//             "Maxi Dress",
//             "Floral Dress",
//             "Turtleneck Top",
//             "Winter Wear",
//             "Knitwear"
//           ].map(cat => (

//             <label
//               key={cat}
//               className="flex items-center justify-between bg-stone-50 hover:bg-stone-100 transition rounded-xl px-4 py-3 cursor-pointer"
//             >

//               <div className="flex items-center gap-3">
//                 <input
//                   type="checkbox"
//                   checked={selectedCategories.includes(cat)}
//                   onChange={() => handleCategoryToggle(cat)}
//                   className="w-4 h-4 accent-stone-800"
//                 />

//                 <span className="text-sm text-stone-700">
//                   {cat}
//                 </span>
//               </div>

//             </label>
//           ))}

//         </div>
//       </div>

//       {/* Price Range */}
//       <div className="mb-10">

//         <h3 className="text-sm font-semibold text-stone-800 mb-5">
//           Price Range
//         </h3>

//         <div className="space-y-3">

//           {[
//             "₹0 - ₹199",
//             "₹199 - ₹399",
//             "₹399 - ₹799",
//             "₹799 - ₹999",
//             "₹999+"
//           ].map(range => (

//             <label
//               key={range}
//               className="flex items-center gap-3 bg-stone-50 hover:bg-stone-100 transition rounded-xl px-4 py-3 cursor-pointer"
//             >

//               <input
//                 type="checkbox"
//                 checked={selectedPriceRange.includes(range)}
//                 onChange={() => handlePriceToggle(range)}
//                 className="w-4 h-4 accent-stone-800"
//               />

//               <span className="text-sm text-stone-700">
//                 {range}
//               </span>

//             </label>
//           ))}

//         </div>
//       </div>

//       {/* Colors */}
//       <div>

//         <h3 className="text-sm font-semibold text-stone-800 mb-5">
//           Colors
//         </h3>

//         <div className="flex flex-wrap gap-3">

//           {colors.map((color) => (

//             <button
//               key={color}
//               onClick={() =>
//                 setSelectedColor(
//                   selectedColor === color ? null : color
//                 )
//               }
//               className={`w-9 h-9 rounded-full border-2 transition-all duration-200 ${
//                 selectedColor === color
//                   ? 'border-black scale-110'
//                   : 'border-stone-200'
//               }`}
//               style={{ backgroundColor: color }}
//             />

//           ))}

//         </div>

//       </div>

//     </div>
//   );
// };

// export default FilterSidebar;

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  selectedPriceRange: string[];
  setSelectedPriceRange: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColor: string | null;
  setSelectedColor: (color: string | null) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategories,
  setSelectedCategories,
  selectedPriceRange,
  setSelectedPriceRange,
  selectedColor,
  setSelectedColor
}) => {

  // Product Colors
  // const colors = [
  //   "#E4C23A",
  //   "#D9B8A9",
  //   "#A55D5D",
  //   "#FFFFFF",
  //   "#F3EFEA"
  // ];
const colors = [
  "#E4C23A",
  "#2B2B2B",
  "#F5F1E8",
  "#D96A8A",
  "#DCC7B8",
  "#6B0F1A",
  "#E8CFCF",
  "#E8D8BE",
  "#D64545"
];
  // Category Toggle
  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Price Toggle
  const handlePriceToggle = (range: string) => {
    setSelectedPriceRange(prev =>
      prev.includes(range)
        ? prev.filter(c => c !== range)
        : [...prev, range]
    );
  };

  // Clear All Filters
  // const handleClearFilters = () => {
  //   setSelectedCategories([]);
  //   setSelectedPriceRange([]);
  //   setSelectedColor(null);
  // };

  return (

    <div className="sticky top-28 bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
            <SlidersHorizontal size={18} className="text-stone-700" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-stone-800">
              Filters
            </h2>

            <p className="text-xs text-stone-500">
              Refine your products
            </p>
          </div>

        </div>

        {/* Clear Button */}
        <button
  type="button"
  onClick={() => {
    setSelectedCategories([]);
    setSelectedPriceRange([]);
    setSelectedColor(null);
  }}
  className="text-[10px] uppercase tracking-[0.2em] text-red-500 hover:text-red-700 transition"
>
  Clear
</button>

      </div>

      {/* Categories */}
      <div className="mb-10">

        <h3 className="text-sm font-semibold text-stone-800 mb-5">
          Categories
        </h3>

        <div className="space-y-3">

          {[
            "Casual Summer Dress",
            "Maxi Dress",
            "Floral Dress",
            "Turtleneck Top",
            "Winter Wear",
            "Knitwear",
            "Casual Wear"
          ].map(cat => (

            <label
              key={cat}
              className="flex items-center justify-between bg-stone-50 hover:bg-stone-100 transition rounded-xl px-4 py-3 cursor-pointer"
            >

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryToggle(cat)}
                  className="w-4 h-4 accent-stone-800"
                />

                <span className="text-sm text-stone-700">
                  {cat}
                </span>

              </div>

            </label>

          ))}

        </div>

      </div>

      {/* Price Range */}
      <div className="mb-10">

        <h3 className="text-sm font-semibold text-stone-800 mb-5">
          Price Range
        </h3>

        <div className="space-y-3">

          {[
            "₹0 - ₹199",
            "₹199 - ₹399",
            "₹399 - ₹799",
            "₹799 - ₹999",
            "₹999+"
          ].map(range => (

            <label
              key={range}
              className="flex items-center gap-3 bg-stone-50 hover:bg-stone-100 transition rounded-xl px-4 py-3 cursor-pointer"
            >

              <input
                type="checkbox"
                checked={selectedPriceRange.includes(range)}
                onChange={() => handlePriceToggle(range)}
                className="w-4 h-4 accent-stone-800"
              />

              <span className="text-sm text-stone-700">
                {range}
              </span>

            </label>

          ))}

        </div>

      </div>

      {/* Colors */}
      {/* <div>

        <h3 className="text-sm font-semibold text-stone-800 mb-5">
          Colors
        </h3>

        <div className="flex flex-wrap gap-3">

          {colors.map((color) => (

            <button
              key={color}
              onClick={() =>
                setSelectedColor(
                  selectedColor === color ? null : color
                )
              }
              className={`w-9 h-9 rounded-full border-2 transition-all duration-200 ${
                selectedColor === color
                  ? 'border-black scale-110'
                  : 'border-stone-200'
              }`}
              style={{ backgroundColor: color }}
            />

          ))}

        </div> */}

      {/* </div> */}

    </div>
  );
};

export default FilterSidebar;