module.exports = function (migration) {
  // Create ProductionRecommendation content type (no dependencies)
  const productionRecommendation = migration
    .createContentType('productionRecommendation')
    .name('Production Recommendation')
    .description('Final product recommendation shown at the end of the wizard')
    .displayField('title');

  productionRecommendation
    .createField('title')
    .name('Title')
    .type('Symbol')
    .required(true)
    .validations([{ size: { max: 255 } }]);

  productionRecommendation
    .createField('productName')
    .name('Product Name')
    .type('Symbol')
    .required(true)
    .validations([{ size: { max: 255 } }]);

  productionRecommendation
    .createField('productDescription')
    .name('Product Description')
    .type('Text')
    .required(true);

  // Create Question content type
  const question = migration
    .createContentType('question')
    .name('Question')
    .description('A question in the wizard flow')
    .displayField('title');

  question
    .createField('title')
    .name('Title')
    .type('Symbol')
    .required(true)
    .validations([{ size: { max: 255 } }]);

  question
    .createField('question')
    .name('Question')
    .type('Text')
    .required(true);

  question
    .createField('answersCollection')
    .name('Answers Collection')
    .type('Array')
    .items({
      type: 'Link',
      linkType: 'Entry',
      validations: [
        {
          linkContentType: ['answer'],
        },
      ],
    });

  // Create Answer content type
  const answer = migration
    .createContentType('answer')
    .name('Answer')
    .description('An answer option for a question')
    .displayField('title');

  answer
    .createField('title')
    .name('Title')
    .type('Symbol')
    .required(true)
    .validations([{ size: { max: 255 } }]);

  answer
    .createField('answer')
    .name('Answer')
    .type('Text')
    .required(true);

  answer
    .createField('nextStepRef')
    .name('Next Step Reference')
    .type('Link')
    .linkType('Entry')
    .validations([
      {
        linkContentType: ['question', 'productionRecommendation'],
      },
    ]);
};

