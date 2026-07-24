from abc import ABC, abstractmethod
from typing import Any


class BaseAgent(ABC):
    """
    Base class for all AI agents.
    """

    @abstractmethod
    def run(self, *args: Any, **kwargs: Any) -> Any:
        """
        Execute the agent.
        """
        pass