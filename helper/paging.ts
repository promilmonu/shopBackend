exports.paging = async (req) => {
  let page, limit, skip;
console.log(req.query.page)
console.log(req.query.limit)
  if (req.query.page) {
    page = parseInt(req.query.page);
    limit = parseInt(req.query.limit || 10);
    skip = (page - 1) * limit;
  } else {
    // No pagination → return undefined values
    page = undefined;
    limit = undefined;
    skip = undefined;
  }

  return { page, limit, skip };
};

exports.metaData = async (page, limit, totalCount) => {
  const meta = {
    totalCount,
    page: parseInt(page),
    limit: parseInt(limit),
    totalPages: Math.ceil(totalCount / limit),
  };
  return meta;
};
