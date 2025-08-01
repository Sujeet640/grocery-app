import React from 'react'

export default function User() {
//   const products = [
//     { name: "Casual Shoes", category: "Shoes", offerPrice: 999, inStock: true, image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage.png", },
//     { name: "Casual Shoes", category: "Shoes", offerPrice: 999, inStock: false, image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage2.png", },
//     { name: "Casual Shoes", category: "Shoes", offerPrice: 999, inStock: true, image: "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/card/productImage3.png", },
// ];

return (
    <div className="flex-1 py-10 flex flex-col justify-between">
        <div className="w-full md:p-10 p-4">
            <h2 className="pb-4 text-lg font-medium">All User</h2>
            <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                <table className="md:table-auto table-fixed w-full overflow-hidden">
                    <thead className="text-gray-900 text-sm text-left">
                        <tr>
                            <th className="px-4 py-3 font-semibold truncate">User Name</th>
                            <th className="px-4 py-3 font-semibold truncate">Phone Number</th>
                            <th className="px-4 py-3 font-semibold truncate">Email</th>
                            <th className="px-4 py-3 font-semibold truncate hidden md:block">Password</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-500">
                    <td className="px-4 py-3">All</td>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);
}
