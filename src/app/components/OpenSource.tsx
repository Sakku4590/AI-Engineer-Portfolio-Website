import React from 'react';
import { motion } from 'motion/react';
import { GitPullRequest, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export function OpenSource() {
  const contributions = [
    {
      project: "Kubernetes Python Client",
      prNumber: "2511",
      prLink: "https://github.com/kubernetes-client/python/pull/2511",
      description: "Fixed no_proxy handling bug in the HTTP client layer",
      impact: "Improved proxy bypass reliability for internal API communication",
      gradient: "from-blue-400 to-cyan-500"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Open Source Contributions
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Contributing to the open source community and improving tools used by developers worldwide
          </p>
        </motion.div>

        <div className="grid gap-8 max-w-3xl mx-auto">
          {contributions.map((contribution, index) => (
            <motion.div
              key={contribution.prNumber}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${contribution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`p-3 rounded-full bg-gradient-to-r ${contribution.gradient} bg-opacity-20`}
                    >
                      <GitPullRequest className="w-6 h-6 text-cyan-400" />
                    </motion.div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 hover:text-cyan-400"
                      onClick={() => window.open(contribution.prLink, '_blank')}
                    >
                      <ExternalLink size={16} className="mr-2" />
                      PR #{contribution.prNumber}
                    </Button>
                  </div>
                  <CardTitle className="text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {contribution.project}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {contribution.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative">
                  <div className="bg-cyan-500/10 p-4 rounded-lg border border-cyan-400/20">
                    <p className="text-cyan-300 text-sm">
                      <span className="font-semibold">Impact:</span> {contribution.impact}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
