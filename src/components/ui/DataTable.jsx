import React, { useEffect, useState } from "react";
import { useTable, usePagination } from "react-table";
import SortDropdown from "./SortDropdown";

const EnhancedServerSideTable = ({
  title = "Table Title",
  columns,
  fetchData,
  loading,
  data,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onSearch,
  buttonLabel = "",
  onButtonClick,
  size = "md",
  isStriped = true,
  onSortChange,
}) => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data,
        manualPagination: true,
        pageCount: totalPages,
      },
      usePagination
    );

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  useEffect(() => {
    if (onSearch) onSearch(searchTerm);
  }, [searchTerm]);
  useEffect(() => {
    if (onSortChange) onSortChange(sortOption);
  }, [sortOption]);
  const sizeClasses = {
    sm: "text-sm px-2 md:px-4 py-2",
    md: "text-md px-3 md:px-6 py-3",
    lg: "text-lg px-4 md:px-8 py-4",
  };

  const calculateSerialNumber = (rowIndex) =>
    (currentPage - 1) * pageSize + rowIndex + 1;

  return (
    <div className="p-3 md:p-6 bg-white rounded-lg border w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 md:gap-0">
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3 w-full md:w-auto">
          {onSortChange && (
            <SortDropdown
              value={sortOption}
              onChange={(option) => setSortOption(option)}
            />
          )}
          {onSearch && (
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="w-full sm:w-56 h-8 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 px-3 py-2 text-sm"
            />
          )}
          {onButtonClick && buttonLabel && (
            <button
              onClick={onButtonClick}
              className="w-full sm:w-auto bg-[#175CD3] hover:bg-blue-700 text-white rounded-md text-xs px-4 py-2 font-semibold"
            >
              {buttonLabel}
            </button>
          )}
        </div>
      </div>
      <div className="overflow-x-auto -mx-3 md:mx-0 border rounded-lg shadow-sm">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden">
            <table
              {...getTableProps()}
              className="min-w-full divide-y divide-gray-200 bg-white table-auto"
            >
              <thead className="bg-gray-50">
                <tr>
                  <th
                    className={`text-center font-semibold uppercase tracking-wider ${sizeClasses[size]} whitespace-nowrap`}
                  >
                    #
                  </th>
                  {headerGroups.map((headerGroup) =>
                    headerGroup.headers.map((column) => {
                      const { key, ...restHeaderProps } =
                        column.getHeaderProps();
                      return (
                        <th
                          key={key}
                          {...restHeaderProps}
                          className={`text-center text-[12px] font-medium tracking-wider text-[#4C596E] ${sizeClasses[size]} whitespace-nowrap`}
                        >
                          {column.render("Header")}
                        </th>
                      );
                    })
                  )}
                </tr>
              </thead>
              <tbody
                {...getTableBodyProps()}
                className={`divide-y divide-gray-200 ${
                  isStriped ? "bg-gray-50" : ""
                }`}
              >
                {loading ? (
                  Array.from({ length: pageSize }).map((_, index) => (
                    <tr key={index} className="animate-pulse">
                      <td
                        className={`text-gray-400 bg-gray-100 ${sizeClasses[size]}`}
                      >
                        &nbsp;
                      </td>
                      {columns.map((_, colIndex) => (
                        <td
                          key={colIndex}
                          className={`text-gray-400 bg-gray-100 ${sizeClasses[size]}`}
                        >
                          <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
                        </td>
                      ))}
                    </tr>
                  ))
                ) : rows.length > 0 ? (
                  rows.map((row, index) => {
                    prepareRow(row);
                    const { key: rowKey, ...restRowProps } = row.getRowProps();
                    return (
                      <tr
                        key={rowKey}
                        {...restRowProps}
                        className={`border-b text-center ${
                          isStriped
                            ? index % 2 === 0
                              ? "bg-gray-100"
                              : "bg-white"
                            : ""
                        }`}
                      >
                        <td
                          className={`text-gray-700 ${sizeClasses[size]} whitespace-nowrap`}
                        >
                          {calculateSerialNumber(index)}
                        </td>
                        {row.cells.map((cell) => {
                          const { key: cellKey, ...restCellProps } =
                            cell.getCellProps();
                          return (
                            <td
                              key={cellKey}
                              {...restCellProps}
                              className={`text-[#4A5568] text-sm ${sizeClasses[size]} whitespace-nowrap`}
                            >
                              {cell.render("Cell")}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="text-center py-4"
                    >
                      No data found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-end items-center mt-6 gap-4">
        {onPageSizeChange && (
          <div className="flex items-center space-x-4 order-2 sm:order-1">
            <span className="text-sm whitespace-nowrap">Rows per page:</span>
            <select
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 px-3 py-1"
              value={pageSize}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
              <option value={50}>50</option>
            </select>
          </div>
        )}
        {onPageChange && totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-2 order-1 sm:order-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`p-2 w-8 h-8 flex items-center justify-center rounded-full border ${
                  page === currentPage
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedServerSideTable;
