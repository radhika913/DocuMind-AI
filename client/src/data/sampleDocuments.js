// Sample document data for frontend development (no backend / vector search)

export const dashboardStats = {
  totalDocuments: 3,
  indexedDocuments: 2,
  processingDocuments: 1,
  totalPages: 228,
  aiQueries: 24,
}

export const sampleDocuments = [
  {
    id: 'ml-handbook',
    name: 'Machine Learning Handbook.pdf',
    pages: 100,
    size: '2.4 MB',
    status: 'Indexed',
    uploadDate: 'Aug 5, 2026',
    structure: [
      {
        id: 'ml-ch1',
        title: 'Chapter 1 — Introduction',
        pageStart: 1,
        pageEnd: 14,
        children: [
          {
            id: 'ml-ch1-1',
            title: '1.1 What is Machine Learning?',
            pageStart: 1,
            pageEnd: 7,
            content:
              'Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing algorithms that can access data and use it to learn for themselves. The process begins with observations or data — examples, direct experience, or instruction — to look for patterns in data and make better decisions in the future.',
          },
          {
            id: 'ml-ch1-2',
            title: '1.2 History of Machine Learning',
            pageStart: 8,
            pageEnd: 14,
            content:
              'The history of machine learning dates back to the 1950s when Arthur Samuel coined the term while working on checkers-playing programs. Early pioneers like Frank Rosenblatt developed the perceptron in 1957. The field experienced cycles of optimism and funding cuts, known as "AI winters," before resurgence driven by increased data availability and computational power in the 21st century.',
          },
        ],
      },
      {
        id: 'ml-ch2',
        title: 'Chapter 2 — Supervised Learning',
        pageStart: 15,
        pageEnd: 40,
        children: [
          {
            id: 'ml-ch2-1',
            title: '2.1 Regression',
            pageStart: 16,
            pageEnd: 23,
            content:
              'Regression analysis is a set of statistical processes for estimating the relationships between a dependent variable and one or more independent variables. Linear regression models the relationship using a linear equation, while polynomial regression fits data to polynomial curves. Regularization techniques like Ridge and Lasso help prevent overfitting by penalizing large coefficients.',
          },
          {
            id: 'ml-ch2-2',
            title: '2.2 Classification',
            pageStart: 24,
            pageEnd: 32,
            content:
              'Classification is the task of predicting discrete class labels for input data. This section discusses Logistic Regression, Decision Trees, Support Vector Machines, and Random Forest. Logistic regression estimates probabilities using the logistic function. Decision trees split data based on feature values. SVMs find optimal hyperplanes separating classes. Random Forest combines multiple decision trees for robust predictions.',
          },
          {
            id: 'ml-ch2-3',
            title: '2.3 Decision Trees',
            pageStart: 33,
            pageEnd: 40,
            content:
              'Decision trees are flowchart-like structures where each internal node represents a test on an attribute, each branch represents the outcome, and each leaf node holds a class label. Popular algorithms include ID3, C4.5, and CART. Key concepts include information gain, Gini impurity, pruning to reduce overfitting, and handling missing values through surrogate splits.',
          },
        ],
      },
      {
        id: 'ml-ch3',
        title: 'Chapter 3 — Unsupervised Learning',
        pageStart: 41,
        pageEnd: 65,
        children: [
          {
            id: 'ml-ch3-1',
            title: '3.1 Clustering',
            pageStart: 42,
            pageEnd: 52,
            content:
              'Clustering groups similar data points without predefined labels. K-means partitions data into k clusters by minimizing within-cluster variance. Hierarchical clustering builds a tree of clusters using agglomerative or divisive approaches. DBSCAN identifies clusters of arbitrary shape based on density. Applications include customer segmentation, image compression, and anomaly detection.',
          },
          {
            id: 'ml-ch3-2',
            title: '3.2 Dimensionality Reduction',
            pageStart: 53,
            pageEnd: 65,
            content:
              'Dimensionality reduction reduces the number of features while preserving important information. Principal Component Analysis (PCA) projects data onto orthogonal axes of maximum variance. t-SNE is used for visualizing high-dimensional data in two or three dimensions. Autoencoders learn compressed representations through neural network architectures with encoder-decoder structures.',
          },
        ],
      },
      {
        id: 'ml-ch4',
        title: 'Chapter 4 — Neural Networks',
        pageStart: 66,
        pageEnd: 100,
        children: [
          {
            id: 'ml-ch4-1',
            title: '4.1 Perceptron',
            pageStart: 67,
            pageEnd: 78,
            content:
              'The perceptron is the simplest form of a neural network, consisting of a single layer of output nodes. It takes multiple inputs, applies weights and a bias, and passes the result through an activation function. While limited to linearly separable problems, the perceptron laid the foundation for modern deep learning architectures and the backpropagation algorithm.',
          },
          {
            id: 'ml-ch4-2',
            title: '4.2 Backpropagation',
            pageStart: 79,
            pageEnd: 100,
            content:
              'Backpropagation is the fundamental algorithm for training neural networks. It computes gradients of the loss function with respect to network weights by applying the chain rule of calculus. The algorithm propagates errors backward from output to input layers, enabling efficient weight updates via gradient descent. Variants include stochastic gradient descent, Adam, and RMSprop optimizers.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-research',
    name: 'Artificial Intelligence Research.pdf',
    pages: 76,
    size: '1.8 MB',
    status: 'Indexed',
    uploadDate: 'Aug 7, 2026',
    structure: [
      {
        id: 'ai-ch1',
        title: 'Chapter 1 — Foundations of AI',
        pageStart: 1,
        pageEnd: 18,
        children: [
          {
            id: 'ai-ch1-1',
            title: '1.1 Definition and Scope',
            pageStart: 1,
            pageEnd: 8,
            content:
              'Artificial Intelligence refers to the simulation of human intelligence in machines programmed to think and learn like humans. The scope encompasses reasoning, knowledge representation, planning, natural language processing, perception, and robotics. Narrow AI focuses on specific tasks, while Artificial General Intelligence (AGI) aims for human-level cognitive abilities across domains.',
          },
          {
            id: 'ai-ch1-2',
            title: '1.2 Turing Test and Intelligence',
            pageStart: 9,
            pageEnd: 18,
            content:
              'The Turing Test, proposed by Alan Turing in 1950, evaluates machine intelligence by whether a human evaluator can distinguish machine responses from human ones. While influential, critics argue it measures deception rather than true understanding. Modern benchmarks include Winograd Schema Challenge, GLUE for language understanding, and comprehensive AI evaluation frameworks.',
          },
        ],
      },
      {
        id: 'ai-ch2',
        title: 'Chapter 2 — Knowledge Representation',
        pageStart: 19,
        pageEnd: 38,
        children: [
          {
            id: 'ai-ch2-1',
            title: '2.1 Semantic Networks',
            pageStart: 20,
            pageEnd: 28,
            content:
              'Semantic networks represent knowledge as graphs where nodes denote concepts and edges represent relationships. They enable inheritance of properties and support inference through path traversal. Frame-based systems extend this with structured slots for attributes. Ontologies like OWL provide formal semantics for knowledge sharing across AI systems and the semantic web.',
          },
          {
            id: 'ai-ch2-2',
            title: '2.2 Logic-Based Systems',
            pageStart: 29,
            pageEnd: 38,
            content:
              'Logic-based AI uses formal logical systems to represent knowledge and perform reasoning. Propositional logic handles simple true/false statements. First-order logic extends this with quantifiers and predicates for richer expression. Expert systems apply rule-based inference for domain-specific problem solving in medicine, engineering, and finance.',
          },
        ],
      },
      {
        id: 'ai-ch3',
        title: 'Chapter 3 — Natural Language Processing',
        pageStart: 39,
        pageEnd: 58,
        children: [
          {
            id: 'ai-ch3-1',
            title: '3.1 Text Processing',
            pageStart: 40,
            pageEnd: 48,
            content:
              'Text processing pipelines include tokenization, stemming, lemmatization, and part-of-speech tagging. Named Entity Recognition identifies people, organizations, and locations in text. Sentiment analysis determines emotional tone. Modern transformer architectures like BERT and GPT have revolutionized NLP tasks through self-attention mechanisms and pre-training on large corpora.',
          },
          {
            id: 'ai-ch3-2',
            title: '3.2 Machine Translation',
            pageStart: 49,
            pageEnd: 58,
            content:
              'Machine translation automatically converts text from one language to another. Early systems used rule-based and statistical approaches. Neural machine translation with sequence-to-sequence models and attention mechanisms achieved state-of-the-art results. Large language models now provide context-aware translation across hundreds of language pairs with remarkable fluency.',
          },
        ],
      },
      {
        id: 'ai-ch4',
        title: 'Chapter 4 — Computer Vision',
        pageStart: 59,
        pageEnd: 76,
        children: [
          {
            id: 'ai-ch4-1',
            title: '4.1 Image Classification',
            pageStart: 60,
            pageEnd: 68,
            content:
              'Image classification assigns labels to entire images. Convolutional Neural Networks (CNNs) dominate this field through hierarchical feature learning. Architectures like ResNet, VGG, and EfficientNet achieve high accuracy on benchmarks like ImageNet. Transfer learning enables applying pre-trained models to new domains with limited labeled data.',
          },
          {
            id: 'ai-ch4-2',
            title: '4.2 Object Detection',
            pageStart: 69,
            pageEnd: 76,
            content:
              'Object detection identifies and localizes multiple objects within images using bounding boxes. YOLO (You Only Look Once) performs real-time detection in a single pass. R-CNN family methods use region proposals for high accuracy. Applications include autonomous vehicles, surveillance, medical imaging, and augmented reality systems.',
          },
        ],
      },
    ],
  },
  {
    id: 'dl-notes',
    name: 'Deep Learning Notes.pdf',
    pages: 52,
    size: '1.2 MB',
    status: 'Processing',
    uploadDate: 'Aug 9, 2026',
    structure: [
      {
        id: 'dl-ch1',
        title: 'Chapter 1 — Deep Learning Basics',
        pageStart: 1,
        pageEnd: 14,
        children: [
          {
            id: 'dl-ch1-1',
            title: '1.1 Neural Network Architecture',
            pageStart: 1,
            pageEnd: 7,
            content:
              'Deep neural networks consist of multiple hidden layers between input and output. Each layer transforms data through weighted connections and activation functions. Common activations include ReLU, sigmoid, and tanh. Depth enables learning hierarchical representations — early layers capture simple features while deeper layers combine them into complex patterns.',
          },
          {
            id: 'dl-ch1-2',
            title: '1.2 Training Deep Networks',
            pageStart: 8,
            pageEnd: 14,
            content:
              'Training deep networks requires careful initialization, appropriate loss functions, and optimization algorithms. Xavier and He initialization prevent vanishing gradients. Batch normalization stabilizes training. Dropout regularization randomly disables neurons to prevent overfitting. Learning rate scheduling and early stopping further improve generalization.',
          },
        ],
      },
      {
        id: 'dl-ch2',
        title: 'Chapter 2 — Convolutional Networks',
        pageStart: 15,
        pageEnd: 30,
        children: [
          {
            id: 'dl-ch2-1',
            title: '2.1 Convolution Layers',
            pageStart: 16,
            pageEnd: 22,
            content:
              'Convolutional layers apply learnable filters across input data to detect local patterns. Parameters include filter size, stride, and padding. Pooling layers reduce spatial dimensions through max or average operations. Stacking conv-pool blocks builds increasingly abstract feature maps for image and signal processing tasks.',
          },
          {
            id: 'dl-ch2-2',
            title: '2.2 Popular Architectures',
            pageStart: 23,
            pageEnd: 30,
            content:
              'Landmark architectures include LeNet for digit recognition, AlexNet which sparked the deep learning revolution, VGG with uniform 3x3 filters, GoogLeNet with inception modules, and ResNet with skip connections solving degradation in very deep networks. Each innovation addressed specific challenges in training and performance.',
          },
        ],
      },
      {
        id: 'dl-ch3',
        title: 'Chapter 3 — Recurrent Networks',
        pageStart: 31,
        pageEnd: 44,
        children: [
          {
            id: 'dl-ch3-1',
            title: '3.1 RNN and LSTM',
            pageStart: 32,
            pageEnd: 38,
            content:
              'Recurrent Neural Networks process sequential data by maintaining hidden states across time steps. Vanilla RNNs suffer from vanishing gradients on long sequences. Long Short-Term Memory (LSTM) networks use gating mechanisms to retain information over extended sequences. GRU offers a simpler gating alternative with comparable performance.',
          },
          {
            id: 'dl-ch3-2',
            title: '3.2 Sequence Applications',
            pageStart: 39,
            pageEnd: 44,
            content:
              'Sequence models excel in language modeling, speech recognition, and time series forecasting. Encoder-decoder architectures with attention enable machine translation and summarization. Transformer models replaced RNNs for many tasks by processing entire sequences in parallel through self-attention, enabling models like GPT and BERT.',
          },
        ],
      },
      {
        id: 'dl-ch4',
        title: 'Chapter 4 — Generative Models',
        pageStart: 45,
        pageEnd: 52,
        children: [
          {
            id: 'dl-ch4-1',
            title: '4.1 GANs',
            pageStart: 46,
            pageEnd: 49,
            content:
              'Generative Adversarial Networks consist of a generator creating synthetic data and a discriminator distinguishing real from fake samples. Through adversarial training, generators learn to produce increasingly realistic outputs. Applications include image synthesis, style transfer, super-resolution, and data augmentation for training other models.',
          },
          {
            id: 'dl-ch4-2',
            title: '4.2 Diffusion Models',
            pageStart: 50,
            pageEnd: 52,
            content:
              'Diffusion models generate data by learning to reverse a gradual noising process. They have achieved state-of-the-art results in image generation, surpassing GANs in quality and diversity. Stable Diffusion and DALL-E demonstrate practical applications in creative tools, enabling text-to-image generation with fine control over outputs.',
          },
        ],
      },
    ],
  },
]

// Flatten structure to find section for a given page
function findSectionForPage(structure, page) {
  for (const chapter of structure) {
    if (page >= chapter.pageStart && page <= chapter.pageEnd) {
      if (chapter.children) {
        for (const section of chapter.children) {
          if (page >= section.pageStart && page <= section.pageEnd) {
            return section
          }
        }
      }
      return chapter
    }
  }
  return null
}

export function getPageContent(documentId, page) {
  const doc = sampleDocuments.find((d) => d.id === documentId)
  if (!doc) return 'Page content not available.'

  const section = findSectionForPage(doc.structure, page)
  if (section?.content) {
    const pageInSection = page - section.pageStart + 1
    const totalInSection = section.pageEnd - section.pageStart + 1
    return `${section.content}\n\n[Page ${page} of ${doc.pages} — ${section.title}, section page ${pageInSection} of ${totalInSection}]`
  }

  return `Sample extracted text for page ${page} of "${doc.name}". This page is part of the document structure and will display full extracted content once PageIndex processing is connected to the backend.`
}

export function formatPageRange(start, end) {
  return `Pages ${start}–${end}`
}

export function getDocumentById(id) {
  return sampleDocuments.find((d) => d.id === id)
}

export const sampleAIQuestions = [
  'What algorithms are discussed in the classification section?',
  'What is the difference between supervised and unsupervised learning?',
  'What does Chapter 4 explain about neural networks?',
]

export const sampleAIResponses = {
  'What algorithms are discussed in the classification section?': {
    answer:
      'The classification section discusses Logistic Regression, Decision Trees, Support Vector Machines, and Random Forest. Logistic regression estimates probabilities using the logistic function. Decision trees split data based on feature values. SVMs find optimal hyperplanes separating classes. Random Forest combines multiple decision trees for robust predictions.',
    sources: [
      {
        document: 'Machine Learning Handbook.pdf',
        path: 'Chapter 2 → Section 2.2',
        pages: '24–32',
        documentId: 'ml-handbook',
      },
    ],
  },
  'What is the difference between supervised and unsupervised learning?': {
    answer:
      'Supervised learning uses labeled training data to learn a mapping from inputs to known outputs. Examples include regression and classification tasks covered in Chapter 2. Unsupervised learning finds hidden patterns in data without labeled responses, including clustering and dimensionality reduction techniques described in Chapter 3. The key distinction is the presence or absence of target labels during training.',
    sources: [
      {
        document: 'Machine Learning Handbook.pdf',
        path: 'Chapter 2 — Supervised Learning',
        pages: '15–40',
        documentId: 'ml-handbook',
      },
      {
        document: 'Machine Learning Handbook.pdf',
        path: 'Chapter 3 — Unsupervised Learning',
        pages: '41–65',
        documentId: 'ml-handbook',
      },
    ],
  },
  'What does Chapter 4 explain about neural networks?': {
    answer:
      'Chapter 4 covers Neural Networks in depth. Section 4.1 explains the Perceptron — the simplest neural network with a single layer of output nodes that applies weights, bias, and activation functions. Section 4.2 details Backpropagation, the fundamental training algorithm that computes loss gradients via the chain rule and enables efficient weight updates through gradient descent and optimizers like Adam and RMSprop.',
    sources: [
      {
        document: 'Machine Learning Handbook.pdf',
        path: 'Chapter 4 → Section 4.1 Perceptron',
        pages: '67–78',
        documentId: 'ml-handbook',
      },
      {
        document: 'Machine Learning Handbook.pdf',
        path: 'Chapter 4 → Section 4.2 Backpropagation',
        pages: '79–100',
        documentId: 'ml-handbook',
      },
    ],
  },
}

export const defaultAIResponse = {
  answer:
    'This is a sample response for demonstration purposes. The AI Assistant will connect to PageIndex-style document reasoning once backend processing is implemented. Try one of the example questions above to see realistic sample answers with source references.',
  sources: [],
}
